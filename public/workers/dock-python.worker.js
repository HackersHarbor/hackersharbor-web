
"use strict";

/**
 * HACKERSHARBOR — DOCK STUDIO PYTHON WORKER
 *
 * Dedicated persistent Pyodide runtime for Dock Studio.
 * Separate from the Practice Python Worker.
 *
 * Pyodide version: 0.29.3
 */

const PYODIDE_VERSION = "0.29.3";

const PYODIDE_BASE_URL =
  `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

// Maximum captured output per stream.
const MAX_STDOUT_LENGTH = 256 * 1024;
const MAX_STDERR_LENGTH = 256 * 1024;

const OUTPUT_TRUNCATION_NOTICE =
  "\n[Output truncated: maximum output size reached.]";

let pyodide = null;
let initializationPromise = null;
let executionQueue = Promise.resolve();

// Track packages successfully loaded through this worker.
const loadedPackages = new Set();

/**
 * Send a message to the main thread.
 */
function sendMessage(message) {
  self.postMessage(message);
}

/**
 * Normalize errors into readable messages.
 */
function getErrorMessage(error) {
  return error instanceof Error
    ? error.message
    : String(error ?? "Unknown Python Worker error.");
}

/**
 * Extract an error stack when available.
 */
function getErrorStack(error) {
  return error instanceof Error && error.stack
    ? error.stack
    : "";
}

/**
 * Initialize Pyodide once.
 */
async function initializePyodide() {
  if (pyodide) {
    return pyodide;
  }

  if (!initializationPromise) {
    initializationPromise = (async () => {
      try {
        sendMessage({
          type: "status",
          status: "loading",
          message: "Initializing Dock Studio Python runtime...",
        });

        importScripts(`${PYODIDE_BASE_URL}pyodide.js`);

        if (typeof self.loadPyodide !== "function") {
          throw new Error(
            "Pyodide loaded, but loadPyodide was not found."
          );
        }

        const runtime = await self.loadPyodide({
          indexURL: PYODIDE_BASE_URL,
        });

        pyodide = runtime;

        return runtime;
      } catch (error) {
        pyodide = null;
        initializationPromise = null;
        loadedPackages.clear();

        throw error;
      }
    })();
  }

  return initializationPromise;
}

/**
 * Create a bounded output collector.
 */
function createOutputCollector(maxLength) {
  let value = "";
  let truncated = false;

  return {
    append(message) {
      if (truncated) {
        return;
      }

      const incoming = String(message ?? "") + "\n";
      const remaining = maxLength - value.length;

      if (incoming.length <= remaining) {
        value += incoming;
        return;
      }

      value += incoming.slice(0, Math.max(0, remaining));
      value += OUTPUT_TRUNCATION_NOTICE;
      truncated = true;
    },

    getValue() {
      return value;
    },

    isTruncated() {
      return truncated;
    },
  };
}

/**
 * Load packages into the persistent runtime.
 *
 * Successfully loaded packages are cached to avoid
 * unnecessary repeated loadPackage calls.
 */
async function loadPythonPackages(packages = []) {
  const runtime = await initializePyodide();

  if (!Array.isArray(packages)) {
    throw new Error("Package list must be an array.");
  }

  const normalizedPackages = [
    ...new Set(
      packages
        .filter((item) => typeof item === "string")
        .map((item) => item.trim())
        .filter(Boolean)
    ),
  ];

  const packagesToLoad = normalizedPackages.filter(
    (packageName) => !loadedPackages.has(packageName)
  );

  if (packagesToLoad.length > 0) {
    await runtime.loadPackage(packagesToLoad);

    // Cache only after successful loading.
    for (const packageName of packagesToLoad) {
      loadedPackages.add(packageName);
    }
  }

  return normalizedPackages;
}

/**
 * Execute Python and capture bounded output.
 */
async function executePython(id, code) {
  const runtime = await initializePyodide();

  const stdout = createOutputCollector(MAX_STDOUT_LENGTH);
  const stderr = createOutputCollector(MAX_STDERR_LENGTH);

  let result = null;

  const startedAt = performance.now();

  runtime.setStdout({
    batched(message) {
      stdout.append(message);
    },
  });

  runtime.setStderr({
    batched(message) {
      stderr.append(message);
    },
  });

  try {
    result = await runtime.runPythonAsync(
      String(code ?? "")
    );

    let resultText = "";

    if (result !== undefined && result !== null) {
      resultText = String(result);
    }

    sendMessage({
      id,
      type: "result",
      success: true,
      stdout: stdout.getValue(),
      stderr: stderr.getValue(),
      result: resultText,
      stdoutTruncated: stdout.isTruncated(),
      stderrTruncated: stderr.isTruncated(),
      elapsedMs: Math.round(
        performance.now() - startedAt
      ),
    });
  } catch (error) {
    sendMessage({
      id,
      type: "result",
      success: false,
      stdout: stdout.getValue(),
      stderr: stderr.getValue(),
      stdoutTruncated: stdout.isTruncated(),
      stderrTruncated: stderr.isTruncated(),
      error: getErrorMessage(error),
      stack: getErrorStack(error),
      elapsedMs: Math.round(
        performance.now() - startedAt
      ),
    });
  } finally {
    if (
      result &&
      typeof result.destroy === "function"
    ) {
      try {
        result.destroy();
      } catch (error) {
        // Cleanup failure must not break the worker queue.
      }
    }
  }
}

/**
 * Handle Worker requests.
 */
async function handleMessage(message) {
  const {
    id,
    type,
    code,
    packages,
  } = message ?? {};

  try {
    switch (type) {
      case "initialize": {
        await initializePyodide();

        sendMessage({
          id,
          type: "initialized",
          success: true,
          version: PYODIDE_VERSION,
          message: "Dock Studio Python runtime is ready.",
        });

        break;
      }

      case "load-packages": {
        const loaded = await loadPythonPackages(
          packages ?? []
        );

        sendMessage({
          id,
          type: "packages-loaded",
          success: true,
          packages: loaded,
        });

        break;
      }

      case "run": {
        await executePython(id, code ?? "");
        break;
      }

      default: {
        sendMessage({
          id,
          type: "error",
          success: false,
          error: `Unknown Dock Studio Worker message type: ${type}`,
        });
      }
    }
  } catch (error) {
    sendMessage({
      id,
      type: "error",
      success: false,
      error: getErrorMessage(error),
      stack: getErrorStack(error),
    });
  }
}

/**
 * Sequential execution queue.
 *
 * Keeps Python operations ordered and protects
 * the persistent runtime from overlapping requests.
 */
self.onmessage = (event) => {
  const message = event.data;

  executionQueue = executionQueue
    .then(() => handleMessage(message))
    .catch((error) => {
      sendMessage({
        id: message?.id,
        type: "error",
        success: false,
        error: getErrorMessage(error),
        stack: getErrorStack(error),
      });
    });
};
