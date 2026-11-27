const PYODIDE_VERSION = "0.26.2";
const PYODIDE_BASE_URL =
  `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

let pyodide = null;
let initializationPromise = null;
let executionQueue = Promise.resolve();

function sendMessage(data) {
  self.postMessage(data);
}

function sendError(id, error) {
  sendMessage({
    id,
    type: "error",
    error: error instanceof Error ? error.message : String(error),
  });
}

async function initializePyodide() {
  if (pyodide) return pyodide;

  if (!initializationPromise) {
    initializationPromise = (async () => {
      importScripts(`${PYODIDE_BASE_URL}pyodide.js`);

      const runtime = await loadPyodide({
        indexURL: PYODIDE_BASE_URL,
      });

      pyodide = runtime;
      return runtime;
    })().catch((error) => {
      initializationPromise = null;
      throw error;
    });
  }

  return initializationPromise;
}

async function executePython(id, code) {
  let stdout = "";
  let stderr = "";

  try {
    const runtime = await initializePyodide();

    runtime.setStdout({
      batched: (value) => {
        stdout += value + "\n";
      },
    });

    runtime.setStderr({
      batched: (value) => {
        stderr += value + "\n";
      },
    });

    await runtime.loadPackagesFromImports(code);

    const result = await runtime.runPythonAsync(code);

    if (result !== undefined && result !== null) {
      if (result.destroy) {
        result.destroy();
      }
    }

    const output = [stdout, stderr]
      .filter(Boolean)
      .join("")
      .trimEnd();

    sendMessage({
      id,
      type: "result",
      result: {
        text: output,
        success: true,
      },
    });
  } catch (error) {
    const errorText =
      error instanceof Error ? error.message : String(error);

    const output = [stdout, stderr, errorText]
      .filter(Boolean)
      .join("")
      .trimEnd();

    sendMessage({
      id,
      type: "result",
      result: {
        text: output,
        success: false,
        error: errorText,
      },
    });
  } finally {
    if (pyodide) {
      pyodide.setStdout({ batched: () => {} });
      pyodide.setStderr({ batched: () => {} });
    }
  }
}

async function loadCSV(id, csvText, variableName = "df") {
  try {
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(variableName)) {
      throw new Error("Invalid Python variable name.");
    }

    const runtime = await initializePyodide();

    await runtime.loadPackage("pandas");

    runtime.globals.set("__harbor_csv_text", csvText);
    runtime.globals.set("__harbor_variable_name", variableName);

    await runtime.runPythonAsync(`
import pandas as pd
import io

globals()[__harbor_variable_name] = pd.read_csv(
    io.StringIO(__harbor_csv_text)
)

del __harbor_csv_text
del __harbor_variable_name
`);

    sendMessage({
      id,
      type: "csv-loaded",
      success: true,
      message: `CSV loaded successfully as ${variableName}.`,
    });
  } catch (error) {
    sendError(id, error);
  }
}

async function resetPython(id) {
  try {
    const runtime = await initializePyodide();

    await runtime.runPythonAsync(`
for __harbor_name in list(globals().keys()):
    if not __harbor_name.startswith("_"):
        try:
            del globals()[__harbor_name]
        except Exception:
            pass
`);

    sendMessage({
      id,
      type: "reset",
      success: true,
      message: "Practice Python session reset.",
    });
  } catch (error) {
    sendError(id, error);
  }
}

async function handleMessage(message) {
  const { id, type, code, csvText, variableName } = message;

  try {
    switch (type) {
      case "execute":
        await executePython(id, code || "");
        break;

      case "loadCSV":
        await loadCSV(id, csvText || "", variableName || "df");
        break;

      case "reset":
        await resetPython(id);
        break;

      case "initialize":
        await initializePyodide();

        sendMessage({
          id,
          type: "initialized",
          success: true,
          message: "Practice Python runtime is ready.",
        });
        break;

      default:
        sendError(id, `Unknown worker message type: ${type}`);
    }
  } catch (error) {
    sendError(id, error);
  }
}

self.onmessage = (event) => {
  const message = event.data;

  executionQueue = executionQueue
    .then(() => handleMessage(message))
    .catch((error) => {
      sendError(message?.id, error);
    });
};

// This worker initializes its own Practice-only Python runtime.
initializePyodide().catch((error) => {
  sendMessage({
    type: "initialization-error",
    error: error instanceof Error ? error.message : String(error),
  });
});
