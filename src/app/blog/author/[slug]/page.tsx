
import Link from "next/link";
import { notFound } from "next/navigation";

import BlogHeader from "@/components/blog/BlogHeader";
import BlogFooter from "@/components/blog/BlogFooter";
import ArticleCard from "@/components/blog/ArticleCard";

import { createSupabasePublicClient } from "@/lib/blog/supabase-public";
import type {
  ArticleSummary,
  BlogAuthor,
  BlogCategory,
} from "@/features/blog/domain/types";

import styles from "./author-page.module.css";

interface AuthorPageProps {
  params: Promise<{ slug: string }>;
}

interface JournalProfileRecord {
  id: string;
  username: string | null;
  display_name: string | null;
  avatar_url: string | null;
  bio: string | null;
}

interface JournalArticleRecord {
  id: string;
  author_id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  cover_image_url: string | null;
  reading_time: number | null;
  featured: boolean | null;
  views_count: number | null;
  published_at: string | null;
  created_at: string;
}

interface JournalCategoryRecord {
  id: string;
  name: string;
  slug: string;
  description: string | null;
}

interface ArticleCategoryRecord {
  article_id: string;
  category_id: string;
}

export const dynamic = "force-dynamic";

async function getAuthorPageData(slug: string): Promise<{
  author: BlogAuthor;
  articles: ArticleSummary[];
} | null> {
  const supabase = createSupabasePublicClient();

  const { data: profileData, error: profileError } = await supabase
    .from("profiles")
    .select("id, username, display_name, avatar_url, bio")
    .eq("username", slug)
    .maybeSingle();

  if (profileError) {
    console.error("Failed to load Journal author:", profileError);
    throw new Error("Unable to load this Journal author.");
  }

  if (!profileData) {
    return null;
  }

  const profile = profileData as JournalProfileRecord;

  const author: BlogAuthor = {
    id: profile.id,
    name:
      profile.display_name?.trim() ||
      profile.username?.trim() ||
      "HackersHarbor Editorial",
    slug: profile.username?.trim() || slug,
    bio: profile.bio?.trim() || "",
    avatarUrl: profile.avatar_url || null,
  };

  const {
    data: articleData,
    error: articleError,
  } = await supabase
    .from("journal_articles")
    .select(
      "id, author_id, title, slug, excerpt, cover_image_url, reading_time, featured, views_count, published_at, created_at"
    )
    .eq("author_id", profile.id)
    .eq("status", "published")
    .not("published_at", "is", null)
    .order("published_at", { ascending: false });

  if (articleError) {
    console.error("Failed to load author articles:", articleError);
    throw new Error("Unable to load this author's articles.");
  }

  const articleRecords = (articleData || []) as JournalArticleRecord[];

  if (articleRecords.length === 0) {
    return {
      author,
      articles: [],
    };
  }

  const articleIds = articleRecords.map((article) => article.id);

  const [
    { data: categoryData, error: categoryError },
    { data: articleCategoryData, error: articleCategoryError },
  ] = await Promise.all([
    supabase
      .from("journal_categories")
      .select("id, name, slug, description"),

    supabase
      .from("journal_article_categories")
      .select("article_id, category_id")
      .in("article_id", articleIds),
  ]);

  if (categoryError) {
    console.error("Failed to load Journal categories:", categoryError);
    throw new Error("Unable to load article categories.");
  }

  if (articleCategoryError) {
    console.error(
      "Failed to load article category relationships:",
      articleCategoryError
    );
    throw new Error("Unable to load article categories.");
  }

  const categories = (categoryData || []) as JournalCategoryRecord[];
  const articleCategoryLinks =
    (articleCategoryData || []) as ArticleCategoryRecord[];

  const categoryMap = new Map<string, BlogCategory>(
    categories.map((category) => [
      category.id,
      {
        id: category.id,
        name: category.name,
        slug: category.slug,
        description: category.description || "",
      },
    ])
  );

  const articleCategoriesMap = new Map<string, BlogCategory[]>();

  for (const link of articleCategoryLinks) {
    const category = categoryMap.get(link.category_id);

    if (!category) {
      continue;
    }

    const existing =
      articleCategoriesMap.get(link.article_id) || [];

    existing.push(category);
    articleCategoriesMap.set(link.article_id, existing);
  }

  const articles: ArticleSummary[] = articleRecords.map((article) => ({
    id: article.id,
    title: article.title,
    slug: article.slug,
    excerpt: article.excerpt || "",
    coverImage: article.cover_image_url || null,
    author,
    categories: articleCategoriesMap.get(article.id) || [],
    readingTime: Math.max(1, Number(article.reading_time) || 1),
    publishedAt: article.published_at || article.created_at,
    featured: article.featured ?? false,
  }));

  return {
    author,
    articles,
  };
}

export default async function AuthorPage({
  params,
}: AuthorPageProps) {
  const { slug } = await params;

  const pageData = await getAuthorPageData(slug);

  if (!pageData) {
    notFound();
  }

  const { author, articles } = pageData;

  return (
    <main className={styles.page}>
      <BlogHeader />

      <div className={styles.container}>
        <nav
          className={styles.breadcrumb}
          aria-label="Breadcrumb"
        >
          <Link href="/blog">Discover</Link>
          <span aria-hidden="true">/</span>
          <span>Authors</span>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{author.name}</span>
        </nav>

        <header className={styles.authorHeader}>
          <div className={styles.authorIdentity}>
            <div className={styles.avatar}>
              {author.avatarUrl ? (
                <img
                  src={author.avatarUrl}
                  alt={`${author.name} profile`}
                />
              ) : (
                <span>
                  {author.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()}
                </span>
              )}
            </div>

            <div className={styles.authorDetails}>
              <span className={styles.eyebrow}>
                HACKERSHARBOR JOURNAL / AUTHOR
              </span>

              <h1>{author.name}</h1>

              <p className={styles.bio}>
                {author.bio ||
                  "Contributor to the HackersHarbor Journal, sharing technical knowledge, practical insights, and engineering perspectives."}
              </p>

              <div className={styles.authorStats}>
                <span>
                  {articles.length.toString().padStart(2, "0")}
                </span>

                <span>
                  {articles.length === 1
                    ? "PUBLISHED ARTICLE"
                    : "PUBLISHED ARTICLES"}
                </span>
              </div>
            </div>
          </div>

          <div
            className={styles.headerDecoration}
            aria-hidden="true"
          >
            <span className={styles.decorationCircle} />
            <span className={styles.decorationLine} />
            <span className={styles.decorationText}>
              KNOWLEDGE / RESEARCH / ENGINEERING
            </span>
          </div>
        </header>

        <section className={styles.articlesSection}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.sectionEyebrow}>
                AUTHOR COLLECTION
              </span>

              <h2>Articles by {author.name}</h2>

              <p>
                Explore the articles and insights published by
                this contributor.
              </p>
            </div>

            <Link href="/blog" className={styles.backLink}>
              All articles
            </Link>
          </div>

          {articles.length > 0 ? (
            <div className={styles.articleGrid}>
              {articles.map((article, index) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <h3>No published articles yet</h3>

              <p>
                Articles from this author will appear here
                when they are published.
              </p>

              <Link href="/blog">
                Explore the Journal
              </Link>
            </div>
          )}
        </section>

        <section className={styles.exploreSection}>
          <div>
            <span className={styles.sectionEyebrow}>
              KEEP EXPLORING
            </span>

            <h2>Discover more from the Journal</h2>

            <p>
              Explore more technical articles, research,
              programming insights, and engineering ideas.
            </p>
          </div>

          <Link href="/blog">
            Explore all articles
            <span aria-hidden="true">↗</span>
          </Link>
        </section>
      </div>

      <BlogFooter />
    </main>
  );
}

