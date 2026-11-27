"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import CodeMirror from "@uiw/react-codemirror";
import { python } from "@codemirror/lang-python";


import {
  AlertCircle,
  CheckCircle2,
  Clock3,
  Code2,
  LoaderCircle,
  Play,
  Terminal,
} from "lucide-react";

import type { PyodideInterface } from "pyodide";

import styles from "./python-ml.module.css";

const PYODIDE_VERSION = "0.29.3";

const PYODIDE_BASE_URL =
  `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

const DEFAULT_PYTHON = `# Welcome to Python ML in Dock.
# Your Python session remains active between executions.

import math

print("Python ML workspace is ready.")

values = [12, 18, 24, 30, 36]

mean_value = sum(values) / len(values)

print("Dataset:", values)
print("Mean:", mean_value)
`;

type ExecutionStatus = "ready" | "running" | "success" | "error";

declare global {
  interface Window {
    loadPyodide?: (options: {
      indexURL: string;
    }) => Promise<PyodideInterface>;

    __dockPyodideScriptPromise?: Promise<void>;
  }
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return String(error);
}

function loadPyodideFromCdn(): Promise<PyodideInterface> {
  if (typeof window === "undefined") {
    return Promise.reject(
      new Error("Python can only be initialized in the browser."),
    );
  }

  const startRuntime = () => {
    if (!window.loadPyodide) {
      throw new Error(
        "Pyodide loaded, but its browser loader was not found.",
      );
    }

    return window.loadPyodide({
      indexURL: PYODIDE_BASE_URL,
    });
  };

  if (window.loadPyodide) {
    return Promise.resolve().then(startRuntime);
  }

  if (!window.__dockPyodideScriptPromise) {
    window.__dockPyodideScriptPromise = new Promise<void>(
      (resolve, reject) => {
        const existing = document.querySelector<HTMLScriptElement>(
          'script[data-dock-pyodide="true"]',
        );

        const script = existing ?? document.createElement("script");

        const fail = () => {
          window.__dockPyodideScriptPromise = undefined;

          reject(
            new Error(
              "Could not load Pyodide from jsDelivr. Check your internet connection or CDN access.",
            ),
          );
        };

        script.addEventListener(
          "load",
          () => resolve(),
          { once: true },
        );

        script.addEventListener(
          "error",
          fail,
          { once: true },
        );

        if (!existing) {
          script.src = `${PYODIDE_BASE_URL}pyodide.js`;
          script.async = true;
          script.dataset.dockPyodide = "true";

          document.head.appendChild(script);
        } else if (window.loadPyodide) {
          resolve();
        }
      },
    );
  }

  return window.__dockPyodideScriptPromise.then(startRuntime);
}

export default function PythonMLWorkbench() {
  const [code, setCode] = useState(DEFAULT_PYTHON);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<ExecutionStatus>("ready");
  const [elapsedMs, setElapsedMs] = useState<number | null>(null);
  const [pythonReady, setPythonReady] = useState(false);

  const pyodideRef = useRef<PyodideInterface | null>(null);

  const pythonInitPromiseRef =
    useRef<Promise<PyodideInterface> | null>(null);

  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;
    };
  }, []);

  const ensurePythonRuntime = useCallback(async () => {
    if (pyodideRef.current) {
      return pyodideRef.current;
    }

    if (!pythonInitPromiseRef.current) {
      pythonInitPromiseRef.current = loadPyodideFromCdn();
    }

    try {
      const py = await pythonInitPromiseRef.current;

      pyodideRef.current = py;

      if (mountedRef.current) {
        setPythonReady(true);
      }

      return py;
    } catch (runtimeError) {
      pythonInitPromiseRef.current = null;
      throw runtimeError;
    }
  }, []);

  const runPython = useCallback(async () => {
    if (status === "running") {
      return;
    }

    setStatus("running");
    setOutput("");
    setError("");
    setElapsedMs(null);

    const startedAt = performance.now();

    let capturedOutput = "";

    try {
      const py = await ensurePythonRuntime();

      py.setStdout({
        batched: (message: string) => {
          capturedOutput += `${message}\n`;
        },
      });

      py.setStderr({
        batched: (message: string) => {
          capturedOutput += `${message}\n`;
        },
      });

      await py.runPythonAsync(code);

      const duration = Math.round(
        performance.now() - startedAt,
      );

      if (!mountedRef.current) {
        return;
      }

      setOutput(
        capturedOutput.trim() ||
          "Python completed successfully. Use print() to display output.",
      );

      setElapsedMs(duration);
      setPythonReady(true);
      setStatus("success");
    } catch (executionError) {
      const duration = Math.round(
        performance.now() - startedAt,
      );

      if (!mountedRef.current) {
        return;
      }

      setError(getErrorMessage(executionError));
      setElapsedMs(duration);
      setStatus("error");
    }
  }, [code, ensurePythonRuntime, status]);

  const handleEditorChange = useCallback((value: string) => {
    setCode(value);
  }, []);

  const handleClearOutput = useCallback(() => {
    setOutput("");
    setError("");
    setElapsedMs(null);

    if (status !== "running") {
      setStatus("ready");
    }
  }, [status]);

  const statusLabel = {
    ready: "Ready",
    running: "Running",
    success: "Execution completed",
    error: "Execution failed",
  }[status];

  return (
    <div className={styles.workspace}>
      <header className={styles.header}>
        <div className={styles.heading}>
          <div className={styles.title}>
            <Code2 size={19} />
            <h1>Python ML</h1>
          </div>

          <p className={styles.subtitle}>
            Build and execute machine-learning workflows with Python.
          </p>
        </div>

        <div className={styles.headerActions}>
          <div
            className={`${styles.status} ${
              status === "running"
                ? styles.statusRunning
                : status === "error"
                  ? styles.statusError
                  : styles.statusReady
            }`}
          >
            <span className={styles.statusDot} />
            {statusLabel}
          </div>

          <button
            type="button"
            className={styles.runButton}
            onClick={runPython}
            disabled={status === "running"}
          >
            {status === "running" ? (
              <LoaderCircle size={15} className="animate-spin" />
            ) : (
              <Play size={15} />
            )}

            {status === "running" ? "Running..." : "Run"}
          </button>
        </div>
      </header>

      <section className={styles.editorArea}>
        <div className={styles.editorToolbar}>
          <div className={styles.fileLabel}>
            <Code2 size={15} />
            <span>main.py</span>
          </div>

          <span className={styles.languageLabel}>
            Python
          </span>
        </div>

        <div className={styles.editor}>
          <CodeMirror
            value={code}
            height="100%"
            extensions={[python()]}
            onChange={handleEditorChange}
            theme="dark"
            basicSetup={{
              lineNumbers: true,
              foldGutter: true,
              highlightActiveLine: true,
              bracketMatching: true,
              autocompletion: true,
              indentOnInput: true,
            }}
          />
        </div>
      </section>

      <section className={styles.outputPanel}>
        <div className={styles.outputHeader}>
          <div className={styles.outputTitle}>
            <Terminal size={15} />
            <span>Output</span>
          </div>

          <div className={styles.outputMeta}>
            {elapsedMs !== null && (
              <span>
                <Clock3 size={13} />
                {elapsedMs} ms
              </span>
            )}

            <button
              type="button"
              onClick={handleClearOutput}
              disabled={status === "running"}
            >
              Clear
            </button>
          </div>
        </div>

        <div className={styles.outputContent}>
          {status === "running" && (
            <div className={styles.outputPlaceholder}>
              <LoaderCircle size={17} className="animate-spin" />
              Initializing or executing Python...
            </div>
          )}

          {status === "ready" && !output && !error && (
            <div className={styles.outputPlaceholder}>
              <Terminal size={17} />
              Run your Python code to see the output here.
            </div>
          )}

          {status === "success" && (
            <div className={styles.outputContent}>
              <div className={styles.outputPlaceholder}>
                <CheckCircle2 size={15} />
                {pythonReady
                  ? "Python session is active."
                  : "Execution completed."}
              </div>

              <pre>{output}</pre>
            </div>
          )}

          {status === "error" && (
            <div className={styles.outputError}>
              <div>
                <AlertCircle size={15} />
                Execution error
              </div>

              <pre>{error}</pre>

              {output && <pre>{output}</pre>}
            </div>
          )}
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerGroup}>
          <span>Python</span>
          <span>Pyodide {PYODIDE_VERSION}</span>
        </div>

        <div className={styles.footerGroup}>
          <span>
            {pythonReady ? "Runtime initialized" : "Runtime not initialized"}
          </span>
          <span>Persistent session</span>
        </div>
      </footer>
    </div>
  );
}

