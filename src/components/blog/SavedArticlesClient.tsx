
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Bookmark, Clock3, Trash2 } from "lucide-react";

import { supabase } from "@/lib/supabase";
import styles from "@/app/blog/saved/saved-articles.module.css";

interface SavedCategory {
  name: string;
  slug: string;
}

interface SavedArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  cover_image_url: string | null;
  reading_time: number | null;
  published_at: string | null;
  status: string;
  journal_article_categories?: Array<{
    journal_categories: SavedCategory | SavedCategory[] | null;
  }>;
}

interface SavedBookmark {
  id: string;
  article_id: string;
  created_at: string;
  article: SavedArticle | SavedArticle[];
}

interface SavedArticleItem {
  bookmarkId: string;
  article: SavedArticle;
  category: SavedCategory | null;
}

type PageStatus = "loading" | "ready" | "signed-out" | "error";

export default function SavedArticlesClient() {
  const [articles, setArticles] = useState<SavedArticleItem[]>([]);
  const [status, setStatus] = useState<PageStatus>("loading");
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const loadSavedArticles = useCallback(async () => {
    setStatus("loading");
    setMessage("");

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;

      if (!user) {
        setArticles([]);
        setStatus("signed-out");
        return;
      }

      const { data, error } = await supabase
        .from("journal_bookmarks")
        .select(`
          id,
          article_id,
          created_at,
          article:journal_articles!inner (
            id,
            title,
            slug,
            excerpt,
            cover_image_url,
            reading_time,
            published_at,
            status,
            journal_article_categories (
              journal_categories (
                name,
                slug
              )
            )
          )
        `)
        .eq("user_id", user.id)
        .eq("article.status", "published")
        .not("article.published_at", "is", null)
        .order("created_at", { ascending: false });

      if (error) throw error;

      const bookmarks = (data ?? []) as unknown as SavedBookmark[];

      const savedItems: SavedArticleItem[] = bookmarks.flatMap((bookmark) => {
        const article = Array.isArray(bookmark.article)
          ? bookmark.article[0]
          : bookmark.article;

        if (!article) return [];

        const categoryRelation = article.journal_article_categories?.[0]
          ?.journal_categories;

        const category = Array.isArray(categoryRelation)
          ? categoryRelation[0] ?? null
          : categoryRelation ?? null;

        return [
          {
            bookmarkId: bookmark.id,
            article,
            category,
          },
        ];
      });

      setArticles(savedItems);
      setStatus("ready");
    } catch (error) {
      console.error("Saved articles loading error:", error);
      setMessage("We couldn't load your saved articles. Please try again.");
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    let active = true;

    const initialize = async () => {
      await loadSavedArticles();
    };

    void initialize();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;

      if (!session?.user) {
        setArticles([]);
        setStatus("signed-out");
        setMessage("");
      } else {
        void loadSavedArticles();
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [loadSavedArticles]);

  const handleRemove = async (
    bookmarkId: string,
    articleId: string
  ) => {
    if (removingId) return;

    setRemovingId(bookmarkId);
    setMessage("");

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;

      if (!user) {
        setStatus("signed-out");
        return;
      }

      const { error } = await supabase
        .from("journal_bookmarks")
        .delete()
        .eq("id", bookmarkId)
        .eq("article_id", articleId)
        .eq("user_id", user.id);

      if (error) throw error;

      setArticles((current) =>
        current.filter((item) => item.bookmarkId !== bookmarkId)
      );

      setMessage("Article removed from your saved articles.");
    } catch (error) {
      console.error("Bookmark removal error:", error);
      setMessage("Unable to remove this article. Please try again.");
    } finally {
      setRemovingId(null);
    }
  };

  const formatDate = (date: string | null) => {
    if (!date) return "";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "";

    return new Intl.DateTimeFormat("en", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(parsedDate);
  };

  return (
    <main className={styles.savedPage}>
      <div className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>
            <Bookmark size={13} aria-hidden="true" />
            Your reading collection
          </p>

          <h1 className={styles.title}>Saved Articles</h1>

          <p className={styles.description}>
            Your personal collection of articles worth revisiting.
            Keep your favourite ideas, tutorials and insights in one place.
          </p>
        </header>

        {status === "loading" && (
          <div className={styles.loadingState} role="status">
            <p>Loading your saved articles...</p>
          </div>
        )}

        {status === "signed-out" && (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>
              <Bookmark size={22} aria-hidden="true" />
            </div>

            <h2 className={styles.emptyTitle}>
              Sign in to view your saved articles
            </h2>

            <p className={styles.emptyDescription}>
              Your bookmarks are connected to your account.
              Sign in to access your personal reading collection.
            </p>

            <Link href="/login" className={styles.browseLink}>
              Sign in
            </Link>
          </div>
        )}

        {status === "error" && (
          <div className={styles.errorState} role="alert">
            <h2 className={styles.emptyTitle}>
              Something went wrong
            </h2>

            <p className={styles.emptyDescription}>
              {message}
            </p>

            <button
              type="button"
              className={styles.browseLink}
              onClick={() => void loadSavedArticles()}
            >
              Try again
            </button>
          </div>
        )}

        {status === "ready" && (
          <>
            <div className={styles.resultBar}>
              <p className={styles.resultCount}>
                {articles.length}{" "}
                {articles.length === 1 ? "saved article" : "saved articles"}
              </p>
            </div>

            {articles.length > 0 ? (
              <div className={styles.articleGrid}>
                {articles.map(({ bookmarkId, article, category }) => (
                  <article className={styles.savedCard} key={bookmarkId}>
                    <Link
                      href={`/blog/${article.slug}`}
                      className={styles.coverLink}
                      aria-label={`Read ${article.title}`}
                    >
                      {article.cover_image_url ? (
                        <img
                          className={styles.coverImage}
                          src={article.cover_image_url}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <div className={styles.coverPlaceholder}>
                          {category?.name ?? "HackersHarbor"}
                        </div>
                      )}
                    </Link>

                    <div className={styles.cardContent}>
                      {category && (
                        <span className={styles.category}>
                          {category.name}
                        </span>
                      )}

                      <h2 className={styles.articleTitle}>
                        <Link href={`/blog/${article.slug}`}>
                          {article.title}
                        </Link>
                      </h2>

                      {article.excerpt && (
                        <p className={styles.excerpt}>
                          {article.excerpt}
                        </p>
                      )}

                      <div className={styles.cardFooter}>
                        <span className={styles.readingTime}>
                          <Clock3
                            size={12}
                            aria-hidden="true"
                            style={{
                              display: "inline",
                              verticalAlign: "middle",
                              marginRight: "5px",
                            }}
                          />
                          {article.reading_time ?? 1} min read
                          {article.published_at && (
                            <> · {formatDate(article.published_at)}</>
                          )}
                        </span>

                        <button
                          type="button"
                          className={styles.removeButton}
                          onClick={() =>
                            void handleRemove(bookmarkId, article.id)
                          }
                          disabled={removingId !== null}
                          aria-label={`Remove ${article.title} from saved articles`}
                        >
                          <Trash2 size={13} aria-hidden="true" />
                          {removingId === bookmarkId
                            ? "Removing..."
                            : "Remove"}
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className={styles.emptyState}>
                <div className={styles.emptyIcon}>
                  <Bookmark size={22} aria-hidden="true" />
                </div>

                <h2 className={styles.emptyTitle}>
                  Your reading list is empty
                </h2>

                <p className={styles.emptyDescription}>
                  When you find an article you want to revisit,
                  select Save and it will appear here.
                </p>

                <Link href="/blog" className={styles.browseLink}>
                  Explore articles
                </Link>
              </div>
            )}
          </>
        )}

        {message && status === "ready" && (
          <p className={styles.statusMessage} role="status">
            {message}
          </p>
        )}
      </div>
    </main>
  );
}
