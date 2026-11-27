"use client";

import { useEffect, useRef, useState } from "react";
import type { ComponentPropsWithoutRef } from "react";

import styles from "./article-code-block.module.css";

interface ArticleCodeBlockProps extends ComponentPropsWithoutRef<"pre"> {
  "data-language"?: string;
}

const LANGUAGE_LABELS: Record<string, string> = {
  js: "JavaScript",
  jsx: "JSX",
  ts: "TypeScript",
  tsx: "TSX",
  py: "Python",
  python: "Python",
  sql: "SQL",
  html: "HTML",
  css: "CSS",
  scss: "SCSS",
  json: "JSON",
  bash: "Bash",
  sh: "Shell",
  shell: "Shell",
  powershell: "PowerShell",
  ps1: "PowerShell",
  markdown: "Markdown",
  md: "Markdown",
  yaml: "YAML",
  yml: "YAML",
  xml: "XML",
  java: "Java",
  cpp: "C++",
  c: "C",
  go: "Go",
  rust: "Rust",
  php: "PHP",
  ruby: "Ruby",
  plaintext: "Plain Text",
  text: "Plain Text",
  txt: "Plain Text",
};

const DOCK_SNIPPET_STORAGE_KEY = "hackersharbor:dock:blog-snippet:v1";

export default function ArticleCodeBlock({
  children,
  className,
  "data-language": language,
  ...props
}: ArticleCodeBlockProps) {
  const codeRef = useRef<HTMLPreElement>(null);
  const copiedTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    return () => {
      if (copiedTimeoutRef.current !== null) {
        clearTimeout(copiedTimeoutRef.current);
      }
    };
  }, []);

  const getCode = () => codeRef.current?.innerText ?? "";

  const showCopiedFeedback = () => {
    setCopied(true);

    if (copiedTimeoutRef.current !== null) {
      clearTimeout(copiedTimeoutRef.current);
    }

    copiedTimeoutRef.current = setTimeout(() => {
      setCopied(false);
      copiedTimeoutRef.current = null;
    }, 2000);
  };

  const copyUsingFallback = (code: string) => {
    const textarea = document.createElement("textarea");
    textarea.value = code;
    textarea.setAttribute("readonly", "");
    textarea.setAttribute("aria-hidden", "true");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "-9999px";
    textarea.style.opacity = "0";

    document.body.appendChild(textarea);

    try {
      textarea.select();
      textarea.setSelectionRange(0, textarea.value.length);

      if (!document.execCommand("copy")) {
        throw new Error("Clipboard copy failed.");
      }
    } finally {
      document.body.removeChild(textarea);
    }
  };

  const handleCopy = async () => {
    const code = getCode();
    if (!code.trim()) return;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(code);
      } else {
        copyUsingFallback(code);
      }

      showCopiedFeedback();
    } catch (error) {
      console.error("Unable to copy code:", error);
      setCopied(false);
    }
  };

  const normalizedLanguage = (language || "")
    .trim()
    .toLowerCase()
    .replace(/^\./, "");

  const displayLanguage =
    LANGUAGE_LABELS[normalizedLanguage] ||
    (normalizedLanguage
      ? normalizedLanguage.charAt(0).toUpperCase() + normalizedLanguage.slice(1)
      : "Code");

  const canRunInDock =
    normalizedLanguage === "sql" ||
    normalizedLanguage === "python" ||
    normalizedLanguage === "py" ||
    normalizedLanguage.startsWith("python");

  const handleRunInDock = () => {
    const code = getCode();
    if (!code.trim()) return;

    const dockLanguage = normalizedLanguage === "sql" ? "sql" : "python";

    try {
      window.sessionStorage.setItem(
        DOCK_SNIPPET_STORAGE_KEY,
        JSON.stringify({
          code,
          language: dockLanguage,
          title: "Blog snippet",
        })
      );

      window.location.assign("/dock");
    } catch (error) {
      console.error("Unable to send snippet to The Dock:", error);
      window.alert(
        "Could not send this snippet to The Dock. Please check your browser storage settings."
      );
    }
  };

  return (
    <div className={styles.codeBlock}>
      <div className={styles.toolbar}>
        <div className={styles.toolbarInfo}>
          <span className={styles.language}>
            <span className={styles.languageIndicator} aria-hidden="true" />
            {displayLanguage}
          </span>
        </div>

        <div className={styles.toolbarActions}>
          {canRunInDock && (
            <button
              type="button"
              className={styles.runButton}
              onClick={handleRunInDock}
              aria-label={`Open ${displayLanguage} code in The Dock`}
            >
              <svg
                className={styles.runIcon}
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path d="M5 3.5L12 8L5 12.5V3.5Z" fill="currentColor" />
              </svg>
              <span>Run in Dock</span>
            </button>
          )}

          <button
            type="button"
            className={`${styles.copyButton} ${
              copied ? styles.copyButtonSuccess : ""
            }`}
            onClick={handleCopy}
            aria-label={copied ? "Code copied" : "Copy code"}
          >
            {copied ? (
              <>
                <svg
                  className={styles.copyIcon}
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3.5 8.2L6.5 11L12.5 5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Copied
              </>
            ) : (
              <>
                <svg
                  className={styles.copyIcon}
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="5.25"
                    y="5.25"
                    width="8"
                    height="9"
                    rx="1.5"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M10.75 5V3.5A1.5 1.5 0 009.25 2H4A1.5 1.5 0 002.5 3.5V10A1.5 1.5 0 004 11.5H5"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </svg>
                Copy
              </>
            )}
          </button>
        </div>
      </div>

      <pre
        {...props}
        ref={codeRef}
        className={`${styles.codeContent} ${className || ""}`.trim()}
      >
        {children}
      </pre>

      <span className={styles.srOnly} aria-live="polite" aria-atomic="true">
        {copied ? "Code copied to clipboard." : ""}
      </span>
    </div>
  );
}
