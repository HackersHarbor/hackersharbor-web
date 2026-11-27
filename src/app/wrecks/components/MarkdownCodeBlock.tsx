"use client";

import {
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { Check, Copy } from "lucide-react";
import { codeToHtml } from "shiki";

import styles from "../styles/wrecks.module.css";

interface MarkdownCodeBlockProps {
  children: ReactNode;
  language?: string;
}

const LANGUAGE_ALIASES: Record<string, string> = {
  js: "javascript",
  jsx: "jsx",
  ts: "typescript",
  tsx: "tsx",
  py: "python",
  sh: "bash",
  shell: "bash",
  yml: "yaml",
  txt: "text",
  plaintext: "text",
};

function normalizeLanguage(language?: string): string {
  const normalized = language?.trim().toLowerCase() || "text";

  return LANGUAGE_ALIASES[normalized] || normalized;
}

export function MarkdownCodeBlock({
  children,
  language,
}: MarkdownCodeBlockProps) {
  const [highlightedHtml, setHighlightedHtml] = useState("");
  const [highlightError, setHighlightError] = useState(false);
  const [copied, setCopied] = useState(false);

  const code = String(children).replace(/\n$/, "");
  const normalizedLanguage = normalizeLanguage(language);

  useEffect(() => {
    let active = true;

    const highlightCode = async () => {
      setHighlightedHtml("");
      setHighlightError(false);

      try {
        const html = await codeToHtml(code, {
          lang: normalizedLanguage,
          theme: "dark-plus",
        });

        if (active) {
          setHighlightedHtml(html);
        }
      } catch {
        if (active) {
          setHighlightError(true);
        }
      }
    };

    void highlightCode();

    return () => {
      active = false;
    };
  }, [code, normalizedLanguage]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch {
      setCopied(false);
    }
  };

  const displayLanguage =
    normalizedLanguage === "text"
      ? "Plain text"
      : normalizedLanguage.toUpperCase();

  return (
    <div className={styles.markdownCodeBlock}>
      <div className={styles.markdownCodeHeader}>
        <span className={styles.markdownCodeLanguage}>
          {displayLanguage}
        </span>

        <button
          type="button"
          className={styles.markdownCopyButton}
          onClick={() => void handleCopy()}
          title={copied ? "Copied to clipboard" : "Copy code"}
          aria-label={copied ? "Code copied" : "Copy code"}
        >
          {copied ? (
            <>
              <Check size={12} />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy size={12} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {highlightedHtml && !highlightError ? (
        <div
          className={styles.markdownCodeContent}
          dangerouslySetInnerHTML={{
            __html: highlightedHtml,
          }}
        />
      ) : (
        <pre className={styles.markdownCodeFallback}>
          <code>{code}</code>
        </pre>
      )}
    </div>
  );
}
