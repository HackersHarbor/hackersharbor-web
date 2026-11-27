
import Link from "next/link";
import {
  ArrowUpRight,
  Bookmark,
  ChevronDown,
} from "lucide-react";

import BlogThemeToggle from "./BlogThemeToggle";
import CommandPalette from "./CommandPalette";

import styles from "./blog-components.module.css";

const BLOG_CATEGORIES = [
  { name: "Programming", slug: "programming" },
  {
    name: "Artificial Intelligence",
    slug: "artificial-intelligence",
  },
  { name: "Data Engineering", slug: "data-engineering" },
  { name: "Python", slug: "python" },
  { name: "SQL", slug: "sql" },
  { name: "Cybersecurity", slug: "cybersecurity" },
  { name: "Web Development", slug: "web-development" },
] as const;

export default function BlogHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link
          href="/blog"
          className={styles.brand}
          aria-label="HackersHarbor Journal home"
        >
          <span className={styles.brandMark} aria-hidden="true">
            H
          </span>

          <span className={styles.brandName}>
            HACKERS<span>HARBOR</span>
            <small>ENGINEERING &amp; TECHNOLOGY</small>
          </span>
        </Link>

        <nav
          className={styles.navigation}
          aria-label="Journal navigation"
        >
          <Link
            href="/blog"
            className={styles.navActive}
            aria-current="page"
          >
            Discover
          </Link>

          <div className={styles.topicsMenu}>
            <button
              type="button"
              className={styles.topicsTrigger}
              aria-haspopup="true"
            >
              Topics
              <ChevronDown
                size={14}
                aria-hidden="true"
              />
            </button>

            <div className={styles.topicsDropdown}>
              <Link
                href="/blog/saved"
                className={styles.topicsSaved}
              >
                <Bookmark
                  size={15}
                  aria-hidden="true"
                />
                Saved Articles
              </Link>

              <div
                className={styles.topicsDivider}
                aria-hidden="true"
              />

              {BLOG_CATEGORIES.map((category) => (
                <Link
                  key={category.slug}
                  href={`/blog/category/${category.slug}`}
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        <div className={styles.headerActions}>
          <CommandPalette
            triggerClassName={styles.searchButton}
          />

          <BlogThemeToggle />

          <Link
            href="/blog/studio"
            className={styles.writeButton}
          >
            Write
            <ArrowUpRight
              size={15}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </header>
  );
}
