
"use client";

import {
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import Link from "next/link";

import {
  Bookmark,
  Check,
  Copy,
  Share2,
} from "lucide-react";

import styles from "./article-reading-experience.module.css";
import popupStyles from "./article-highlight-popup.module.css";

interface ArticleHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

interface ArticleReadingExperienceProps {
  children: ReactNode;
  readingTime: number;
}

interface HighlightSelection {
  text: string;
  top: number;
  left: number;
}

interface SavedHighlight {
  id: string;
  text: string;
  url: string;
  articleTitle: string;
  createdAt: string;
}

const HIGHLIGHTS_STORAGE_KEY = "hackersharbor-blog-highlights";

function createHeadingId(text: string, index: number): string {
  const slug = text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

  return slug || `article-section-${index + 1}`;
}

export default function ArticleReadingExperience({
  children,
  readingTime,
}: ArticleReadingExperienceProps) {
  const experienceRef = useRef<HTMLDivElement>(null);
  const articleRef = useRef<HTMLDivElement>(null);

  const [headings, setHeadings] = useState<ArticleHeading[]>([]);
  const [activeHeading, setActiveHeading] = useState("");
  const [progress, setProgress] = useState(0);

  const [highlight, setHighlight] =
    useState<HighlightSelection | null>(null);

  const [highlightMessage, setHighlightMessage] = useState("");
  const [isSavingHighlight, setIsSavingHighlight] = useState(false);

  // Automatically measure the sticky blog header.
  useEffect(() => {
    const experience = experienceRef.current;

    if (!experience) return;

    const header = document.querySelector<HTMLElement>("header");

    if (!header) return;

    const updateHeaderOffset = () => {
      const headerHeight = header.getBoundingClientRect().height;

      experience.style.setProperty(
        "--blog-header-offset",
        `${Math.ceil(headerHeight)}px`
      );
    };

    updateHeaderOffset();

    let resizeObserver: ResizeObserver | null = null;

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        updateHeaderOffset();
      });

      resizeObserver.observe(header);
    }

    window.addEventListener("resize", updateHeaderOffset);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", updateHeaderOffset);
    };
  }, []);

  // Calculate reading progress.
  const updateProgress = useCallback(() => {
    const article = articleRef.current;

    if (!article) return;

    const rect = article.getBoundingClientRect();
    const articleTop = window.scrollY + rect.top;
    const articleHeight = article.offsetHeight;
    const availableScroll = articleHeight - window.innerHeight;

    if (availableScroll <= 0) {
      setProgress(window.scrollY >= articleTop ? 100 : 0);
      return;
    }

    const currentProgress =
      ((window.scrollY - articleTop) / availableScroll) * 100;

    setProgress(Math.min(100, Math.max(0, currentProgress)));
  }, []);

  // Extract headings from the explicitly identified Markdown content.
  useEffect(() => {
    const article = articleRef.current;

    if (!article) return;

    const content = article.querySelector<HTMLElement>(
      "[data-article-markdown]"
    );

    if (!content) {
      setHeadings([]);
      setActiveHeading("");
      return;
    }

    const elements = Array.from(
      content.querySelectorAll<HTMLElement>("h2, h3")
    );

    const usedIds = new Set<string>();

    const extractedHeadings: ArticleHeading[] = elements.map(
      (element, index) => {
        const text = element.textContent?.trim() || "";
        const baseId = createHeadingId(text, index);

        let id = baseId;
        let suffix = 2;

        while (usedIds.has(id)) {
          id = `${baseId}-${suffix}`;
          suffix += 1;
        }

        usedIds.add(id);
        element.id = id;

        return {
          id,
          text,
          level: Number(element.tagName.substring(1)) as 2 | 3,
        };
      }
    );

    setHeadings(extractedHeadings);

    if (extractedHeadings.length > 0) {
      setActiveHeading(extractedHeadings[0].id);
    } else {
      setActiveHeading("");
    }

    // Track the currently visible article heading.
    let observer: IntersectionObserver | null = null;

    if (
      elements.length > 0 &&
      typeof IntersectionObserver !== "undefined"
    ) {
      observer = new IntersectionObserver(
        (entries) => {
          const visibleHeadings = entries
            .filter((entry) => entry.isIntersecting)
            .sort(
              (a, b) =>
                a.boundingClientRect.top -
                b.boundingClientRect.top
            );

          if (visibleHeadings.length > 0) {
            setActiveHeading(visibleHeadings[0].target.id);
          }
        },
        {
          rootMargin: "-15% 0px -70% 0px",
          threshold: 0,
        }
      );

      elements.forEach((element) => {
        observer?.observe(element);
      });
    }

    // Initialize reading progress.
    updateProgress();

    window.addEventListener("scroll", updateProgress, {
      passive: true,
    });

    window.addEventListener("resize", updateProgress);

    return () => {
      observer?.disconnect();

      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [updateProgress]);

  // Navigate to a selected article section.
  const navigateToHeading = useCallback((id: string) => {
    const article = articleRef.current;

    if (!article) return;

    const target = article.querySelector<HTMLElement>(
      `#${CSS.escape(id)}`
    );

    if (!target) return;

    target.scrollIntoView({
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "auto"
        : "smooth",
      block: "start",
    });

    setActiveHeading(id);
  }, []);

  // Detect selected text inside the article.
  const handleTextSelection = useCallback(() => {
    const article = articleRef.current;
    const selection = window.getSelection();

    if (!article || !selection || selection.isCollapsed) {
      return;
    }

    const selectedText = selection.toString().trim();

    if (!selectedText || selectedText.length < 2) {
      setHighlight(null);
      return;
    }

    const range = selection.getRangeAt(0);
    const selectionNode = range.commonAncestorContainer;

    const selectionElement =
      selectionNode.nodeType === Node.ELEMENT_NODE
        ? (selectionNode as Element)
        : selectionNode.parentElement;

    if (!selectionElement || !article.contains(selectionElement)) {
      setHighlight(null);
      return;
    }

    const rect = range.getBoundingClientRect();

    if (!rect.width && !rect.height) {
      setHighlight(null);
      return;
    }

    const popupWidth = 310;
    const popupHeight = 50;

    const left = Math.max(
      10,
      Math.min(
        rect.left + rect.width / 2 - popupWidth / 2,
        window.innerWidth - popupWidth - 10
      )
    );

    let top = rect.top - popupHeight - 12;

    if (top < 10) {
      top = rect.bottom + 12;
    }

    if (top + popupHeight > window.innerHeight - 10) {
      top = Math.max(10, window.innerHeight - popupHeight - 10);
    }

    setHighlight({
      text: selectedText,
      top,
      left,
    });

    setHighlightMessage("");
  }, []);

  // Listen for mouse and keyboard text selection.
  useEffect(() => {
    const article = articleRef.current;

    if (!article) return;

    const handleMouseUp = () => {
      window.setTimeout(handleTextSelection, 10);
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      if (
        ["Shift", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(
          event.key
        )
      ) {
        handleTextSelection();
      }
    };

    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target;

      if (
        target instanceof Element &&
        target.closest(`.${popupStyles.popup}`)
      ) {
        return;
      }

      if (!article.contains(target as Node)) {
        setHighlight(null);
      }
    };

    const handleScroll = () => {
      setHighlight(null);
    };

    article.addEventListener("mouseup", handleMouseUp);
    article.addEventListener("keyup", handleKeyUp);

    document.addEventListener("mousedown", handleOutsideClick);

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      article.removeEventListener("mouseup", handleMouseUp);
      article.removeEventListener("keyup", handleKeyUp);

      document.removeEventListener("mousedown", handleOutsideClick);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [handleTextSelection]);

  // Copy the selected passage.
  const copyHighlight = useCallback(async () => {
    if (!highlight) return;

    try {
      await navigator.clipboard.writeText(highlight.text);
      setHighlightMessage("Copied to clipboard.");
    } catch (error) {
      console.error("Highlight copy error:", error);
      setHighlightMessage("Unable to copy this selection.");
    }
  }, [highlight]);

  // Share the selected passage on X.
  const shareOnX = useCallback(() => {
    if (!highlight) return;

    const articleUrl = window.location.href;
    const shareText = `"${highlight.text}"`;

    const url = new URL("https://twitter.com/intent/tweet");

    url.searchParams.set("text", shareText);
    url.searchParams.set("url", articleUrl);

    window.open(
      url.toString(),
      "_blank",
      "noopener,noreferrer"
    );
  }, [highlight]);

  // Prepare the selected passage for LinkedIn sharing.
  const shareOnLinkedIn = useCallback(async () => {
    if (!highlight) return;

    try {
      await navigator.clipboard.writeText(
        `"${highlight.text}"\n\n${window.location.href}`
      );

      setHighlightMessage(
        "Passage copied. Add it to your LinkedIn post."
      );
    } catch (error) {
      console.error("LinkedIn share preparation error:", error);
      setHighlightMessage("Unable to copy the selected passage.");
    }

    const url = new URL(
      "https://www.linkedin.com/sharing/share-offsite/"
    );

    url.searchParams.set("url", window.location.href);

    window.open(
      url.toString(),
      "_blank",
      "noopener,noreferrer"
    );
  }, [highlight]);

  // Save the selected passage in browser storage.
  const saveHighlight = useCallback(() => {
    if (!highlight || isSavingHighlight) return;

    setIsSavingHighlight(true);

    try {
      const existingValue = localStorage.getItem(
        HIGHLIGHTS_STORAGE_KEY
      );

      const savedHighlights: SavedHighlight[] = existingValue
        ? JSON.parse(existingValue)
        : [];

      const articleTitle =
        document.querySelector("h1")?.textContent?.trim() ||
        document.title;

      const newHighlight: SavedHighlight = {
        id: crypto.randomUUID(),
        text: highlight.text,
        url: window.location.href,
        articleTitle,
        createdAt: new Date().toISOString(),
      };

      savedHighlights.unshift(newHighlight);

      localStorage.setItem(
        HIGHLIGHTS_STORAGE_KEY,
        JSON.stringify(savedHighlights)
      );

      setHighlightMessage("Highlight saved.");
    } catch (error) {
      console.error("Highlight saving error:", error);
      setHighlightMessage("Unable to save this highlight.");
    } finally {
      setIsSavingHighlight(false);
    }
  }, [highlight, isSavingHighlight]);

  return (
    <div
      ref={experienceRef}
      className={styles.experience}
    >
      {/* Reading progress indicator */}
      <div
        className={styles.progressTrack}
        role="progressbar"
        aria-label="Article reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
      >
        <div
          className={styles.progressBar}
          style={{
            width: `${progress}%`,
          }}
        />
      </div>

      {/* Highlight selection popup */}
      {highlight && (
        <div
          className={popupStyles.popup}
          style={{
            top: highlight.top,
            left: highlight.left,
          }}
          role="toolbar"
          aria-label="Selected text actions"
          onMouseDown={(event) => event.preventDefault()}
        >
          <button
            type="button"
            className={`${popupStyles.action} ${popupStyles.primaryAction}`}
            onClick={copyHighlight}
            title="Copy selected text"
          >
            <Copy size={14} />
            Copy
          </button>

          <span className={popupStyles.separator} />

          <button
            type="button"
            className={popupStyles.action}
            onClick={shareOnX}
            title="Share on X"
            aria-label="Share on X"
          >
            <Share2 size={14} />
            X
          </button>

          <button
            type="button"
            className={popupStyles.action}
            onClick={shareOnLinkedIn}
            title="Share on LinkedIn"
            aria-label="Share on LinkedIn"
          >
            <span aria-hidden="true">in</span>
            LinkedIn
          </button>

          <span className={popupStyles.separator} />

          <button
            type="button"
            className={popupStyles.action}
            onClick={saveHighlight}
            disabled={isSavingHighlight}
            title="Save highlighted passage"
            aria-label="Save highlighted passage"
          >
            {highlightMessage === "Highlight saved." ? (
              <Check size={15} />
            ) : (
              <Bookmark size={14} />
            )}
          </button>

          {highlightMessage && (
            <span
              className={popupStyles.status}
              role="status"
              aria-live="polite"
            >
              {highlightMessage}
            </span>
          )}
        </div>
      )}

      <div className={styles.layout}>
        {/* Article table of contents */}
        <aside
          className={styles.toc}
          aria-label="Article table of contents"
        >
          <div className={styles.tocHeader}>
            <span className={styles.tocTitle}>
              ON THIS PAGE
            </span>

            <span className={styles.progressLabel}>
              {Math.round(progress)}% read
            </span>
          </div>

          {headings.length > 0 ? (
            <nav aria-label="Article sections">
              <ul className={styles.tocList}>
                {headings.map((heading) => (
                  <li
                    key={heading.id}
                    className={
                      heading.level === 3
                        ? styles.tocSubItem
                        : styles.tocItem
                    }
                  >
                    <button
                      type="button"
                      className={`${styles.tocLink} ${
                        activeHeading === heading.id
                          ? styles.active
                          : ""
                      }`}
                      aria-current={
                        activeHeading === heading.id
                          ? "location"
                          : undefined
                      }
                      onClick={() =>
                        navigateToHeading(heading.id)
                      }
                    >
                      {heading.text}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          ) : (
            <p className={styles.tocEmpty}>
              No article sections available.
            </p>
          )}

          {/* Sidebar footer */}
          <div className={styles.sidebarFooter}>
            <span className={styles.readingTime}>
              {readingTime} minute read
            </span>

            <Link
              href="/blog"
              className={styles.backLink}
            >
              ← Back to all articles
            </Link>
          </div>
        </aside>

        {/* Article content */}
        <div
          ref={articleRef}
          className={styles.article}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
