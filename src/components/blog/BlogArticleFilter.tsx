
"use client";

import { useMemo, useState } from "react";

import type {
  ArticleSummary,
  BlogCategory,
} from "@/features/blog/domain/types";

import ArticleCard from "./ArticleCard";
import styles from "./blog-article-filter.module.css";

interface BlogArticleFilterProps {
  articles: ArticleSummary[];
  categories: BlogCategory[];
}

export default function BlogArticleFilter({
  articles,
  categories,
}: BlogArticleFilterProps) {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredArticles = useMemo(() => {
    if (activeCategory === "all") {
      return articles;
    }

    return articles.filter((article) =>
      article.categories.some(
        (category) => category.slug === activeCategory
      )
    );
  }, [articles, activeCategory]);

  return (
    <div className={styles.filterContainer}>
      <div
        className={styles.filterBar}
        role="group"
        aria-label="Filter articles by category"
      >
        <button
          type="button"
          className={`${styles.filterChip} ${
            activeCategory === "all"
              ? styles.filterChipActive
              : ""
          }`}
          onClick={() => setActiveCategory("all")}
          aria-pressed={activeCategory === "all"}
        >
          All articles
          <span className={styles.categoryCount}>
            {articles.length}
          </span>
        </button>

        {categories.map((category) => {
          const count = articles.filter((article) =>
            article.categories.some(
              (item) => item.slug === category.slug
            )
          ).length;

          return (
            <button
              key={category.id}
              type="button"
              className={`${styles.filterChip} ${
                activeCategory === category.slug
                  ? styles.filterChipActive
                  : ""
              }`}
              onClick={() => setActiveCategory(category.slug)}
              aria-pressed={activeCategory === category.slug}
            >
              {category.name}
              <span className={styles.categoryCount}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className={styles.resultsHeader} aria-live="polite">
        <span>
          {filteredArticles.length === 1
            ? "1 article"
            : `${filteredArticles.length} articles`}
        </span>

        {activeCategory !== "all" && (
          <button
            type="button"
            className={styles.clearFilter}
            onClick={() => setActiveCategory("all")}
          >
            Clear filter
          </button>
        )}
      </div>

      {filteredArticles.length > 0 ? (
        <div className={styles.articleGrid}>
          {filteredArticles.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
            />
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <span className={styles.emptyMark}>—</span>

          <h3>No articles in this category yet</h3>

          <p>
            New articles will appear here when they are
            published in this category.
          </p>

          <button
            type="button"
            onClick={() => setActiveCategory("all")}
          >
            View all articles
          </button>
        </div>
      )}
    </div>
  );
}
