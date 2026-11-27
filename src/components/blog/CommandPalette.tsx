
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Search,
  X,
} from "lucide-react";

import { createSupabasePublicClient } from "@/lib/blog/supabase-public";

import styles from "./command-palette.module.css";

interface ArticleCategory {
  name: string;
  slug: string;
}

interface SearchResult {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  cover_image_url: string | null;
  reading_time: number | null;
  published_at: string | null;
  rank: number;
  categories: ArticleCategory[];
}

interface CommandPaletteProps {
  triggerClassName?: string;
}

export default function CommandPalette({
  triggerClassName,
}: CommandPaletteProps) {
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [portalReady, setPortalReady] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);
  const requestIdRef = useRef(0);

  // Make the document body available for the portal after mounting.
  useEffect(() => {
    setPortalReady(true);
  }, []);

  const closePalette = useCallback(() => {
    setIsOpen(false);
    setQuery("");
    setResults([]);
    setActiveIndex(0);
    setError("");
  }, []);

  const openPalette = useCallback(() => {
    setIsOpen(true);
  }, []);

  // Open with Ctrl + K or Cmd + K.
  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      const isSearchShortcut =
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k";

      if (isSearchShortcut) {
        event.preventDefault();
        setIsOpen(true);
      }

      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleGlobalKeyDown);

    return () => {
      window.removeEventListener("keydown", handleGlobalKeyDown);
    };
  }, []);

  // Prevent the page behind the palette from scrolling.
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Focus the search input when the palette opens.
  useEffect(() => {
    if (!isOpen || !portalReady) return;

    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [isOpen, portalReady]);

  // Search Supabase with a short debounce.
  useEffect(() => {
    const searchTerm = query.trim();
    const currentRequestId = ++requestIdRef.current;

    if (!isOpen || searchTerm.length < 2) {
      setResults([]);
      setIsLoading(false);
      setError("");
      setActiveIndex(0);
      return;
    }

    setIsLoading(true);
    setError("");

    const timeout = window.setTimeout(async () => {
      try {
        const supabase = createSupabasePublicClient();

        const { data, error: searchError } = await supabase.rpc(
          "search_published_journal_articles",
          {
            query_text: searchTerm,
            result_limit: 10,
          }
        );

        if (currentRequestId !== requestIdRef.current) {
          return;
        }

        if (searchError) {
          throw searchError;
        }

        setResults((data ?? []) as SearchResult[]);
        setActiveIndex(0);
      } catch (searchError) {
        if (currentRequestId !== requestIdRef.current) {
          return;
        }

        console.error("Blog search failed:", searchError);

        setResults([]);
        setError(
          "Search is temporarily unavailable. Please try again."
        );
      } finally {
        if (currentRequestId === requestIdRef.current) {
          setIsLoading(false);
        }
      }
    }, 250);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [query, isOpen]);

  const handleInputKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();

      setActiveIndex((current) =>
        results.length
          ? (current + 1) % results.length
          : 0
      );
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();

      setActiveIndex((current) =>
        results.length
          ? (current - 1 + results.length) % results.length
          : 0
      );
    }

    if (event.key === "Enter" && results[activeIndex]) {
      event.preventDefault();

      router.push(`/blog/${results[activeIndex].slug}`);
      closePalette();
    }

    if (event.key === "Escape") {
      event.preventDefault();
      closePalette();
    }
  };

  const palette = (
    <div
      className={styles.overlay}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          closePalette();
        }
      }}
    >
      <section
        className={styles.palette}
        role="dialog"
        aria-modal="true"
        aria-label="Search HackersHarbor articles"
      >
        <div className={styles.searchArea}>
          <Search
            className={styles.searchIcon}
            size={20}
            aria-hidden="true"
          />

          <input
            ref={inputRef}
            type="search"
            className={styles.input}
            placeholder="Search articles, topics, and ideas..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleInputKeyDown}
            aria-label="Search published articles"
            aria-controls="blog-search-results"
            aria-activedescendant={
              results[activeIndex]
                ? `blog-search-result-${results[activeIndex].id}`
                : undefined
            }
            autoComplete="off"
            spellCheck={false}
          />

          <button
            type="button"
            className={styles.closeButton}
            onClick={closePalette}
            aria-label="Close search"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div
          className={styles.results}
          id="blog-search-results"
        >
          {!query.trim() && (
            <div className={styles.emptyState}>
              <Search size={23} aria-hidden="true" />
              <p>Find something worth exploring.</p>
              <span>
                Search across articles, categories, and content.
              </span>
            </div>
          )}

          {query.trim().length === 1 && (
            <div className={styles.message}>
              Type at least 2 characters to search.
            </div>
          )}

          {isLoading && (
            <div className={styles.message} role="status">
              Searching articles...
            </div>
          )}

          {!isLoading && error && (
            <div className={styles.error} role="alert">
              {error}
            </div>
          )}

          {!isLoading &&
            !error &&
            query.trim().length >= 2 &&
            results.length === 0 && (
              <div className={styles.emptyState}>
                <Search size={23} aria-hidden="true" />
                <p>No matching articles found.</p>
                <span>
                  Try another keyword or topic.
                </span>
              </div>
            )}

          {!error && results.length > 0 && (
            <div
              className={styles.resultList}
              role="listbox"
              aria-label="Article search results"
            >
              {results.map((article, index) => (
                <Link
                  key={article.id}
                  id={`blog-search-result-${article.id}`}
                  href={`/blog/${article.slug}`}
                  className={`${styles.resultItem} ${
                    activeIndex === index
                      ? styles.resultActive
                      : ""
                  }`}
                  role="option"
                  aria-selected={activeIndex === index}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={closePalette}
                >
                  <div className={styles.resultContent}>
                    <div className={styles.resultCategories}>
                      {article.categories?.slice(0, 2).map(
                        (category) => (
                          <span key={category.slug}>
                            {category.name}
                          </span>
                        )
                      )}
                    </div>

                    <h3>{article.title}</h3>

                    {article.excerpt && (
                      <p>{article.excerpt}</p>
                    )}

                    {article.reading_time && (
                      <span className={styles.readingTime}>
                        {article.reading_time} min read
                      </span>
                    )}
                  </div>

                  <ArrowUpRight
                    className={styles.resultArrow}
                    size={17}
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          )}
        </div>

        <footer className={styles.footer}>
          <div className={styles.keyboardHints}>
            <span>
              <kbd>↑</kbd>
              <kbd>↓</kbd>
              Navigate
            </span>

            <span>
              <kbd>Enter</kbd>
              Open article
            </span>

            <span>
              <kbd>Esc</kbd>
              Close
            </span>
          </div>

          <span className={styles.footerBrand}>
            HACKERSHARBOR
          </span>
        </footer>
      </section>
    </div>
  );

  return (
    <>
      <button
        type="button"
        className={triggerClassName}
        onClick={openPalette}
        aria-label="Search articles"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        <Search size={17} aria-hidden="true" />
      </button>

      {portalReady && isOpen
        ? createPortal(palette, document.body)
        : null}
    </>
  );
}
