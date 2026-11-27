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

import {
  BLOG_TOPICS,
  getCategoriesForTopic,
} from "@/lib/blog/topics";

import styles from "./topic-page.module.css";

interface TopicPageProps {
  params: Promise<{ slug: string }>;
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

interface JournalProfileRecord {
  id: string;
  username: string | null;
  display_name: string | null;
  avatar_url: string | null;
  bio: string | null;
}

export const dynamic = "force-dynamic";

export default async function TopicPage({
  params,
}: TopicPageProps) {
  const { slug } = await params;

  const topic = BLOG_TOPICS.find(
    (item) => item.slug === slug
  );

  if (!topic) {
    notFound();
  }

  const supabase = createSupabasePublicClient();

  // 1. Load published articles and available categories.
  const [
    { data: articleData, error: articlesError },
    { data: categoryData, error: categoriesError },
  ] = await Promise.all([
    supabase
      .from("journal_articles")
      .select(`
        id,
        author_id,
        title,
        slug,
        excerpt,
        cover_image_url,
        reading_time,
        featured,
        published_at,
        created_at
      `)
      .eq("status", "published")
      .not("published_at", "is", null)
      .order("published_at", { ascending: false })
      .limit(50),

    supabase
      .from("journal_categories")
      .select("id, name, slug, description"),
  ]);

  if (articlesError) {
    console.error(
      "Journal topic article loading error:",
      articlesError
    );
    throw new Error("Unable to load topic articles.");
  }

  if (categoriesError) {
    console.error(
      "Journal topic category loading error:",
      categoriesError
    );
    throw new Error("Unable to load journal categories.");
  }

  const publishedArticles = (
    articleData ?? []
  ) as JournalArticleRecord[];

  const allCategories = (
    categoryData ?? []
  ) as JournalCategoryRecord[];

  // 2. Load category relationships for the published articles.
  const articleIds = publishedArticles.map(
    (article) => article.id
  );

  let articleCategoryLinks: ArticleCategoryRecord[] = [];

  if (articleIds.length > 0) {
    const {
      data: relationshipData,
      error: relationshipsError,
    } = await supabase
      .from("journal_article_categories")
      .select("article_id, category_id")
      .in("article_id", articleIds);

    if (relationshipsError) {
      console.error(
        "Journal topic category relationship error:",
        relationshipsError
      );
      throw new Error(
        "Unable to load article category relationships."
      );
    }

    articleCategoryLinks = (
      relationshipData ?? []
    ) as ArticleCategoryRecord[];
  }

  // 3. Build the category lookup.
  const categoryMap = new Map<string, BlogCategory>(
    allCategories.map((category) => [
      category.id,
      {
        id: category.id,
        name: category.name,
        slug: category.slug,
        description: category.description ?? "",
      },
    ])
  );

  // 4. Load author profiles.
  const authorIds = [
    ...new Set(
      publishedArticles.map((article) => article.author_id)
    ),
  ];

  const authorMap = new Map<string, BlogAuthor>();

  if (authorIds.length > 0) {
    const {
      data: profileData,
      error: profilesError,
    } = await supabase
      .from("profiles")
      .select("id, username, display_name, avatar_url, bio")
      .in("id", authorIds);

    if (profilesError) {
      console.error(
        "Journal topic author profile loading error:",
        profilesError
      );
    } else {
      const profiles = (
        profileData ?? []
      ) as JournalProfileRecord[];

      for (const profile of profiles) {
        const authorName =
          profile.display_name?.trim() ||
          profile.username?.trim() ||
          "HackersHarbor Editorial";

        const authorSlug =
          profile.username?.trim() ||
          "hackersharbor-editorial";

        authorMap.set(profile.id, {
          id: profile.id,
          name: authorName,
          slug: authorSlug,
          bio: profile.bio ?? null,
          avatarUrl: profile.avatar_url ?? null,
        });
      }
    }
  }

  // 5. Convert database records into ArticleSummary objects.
  const articles: ArticleSummary[] = publishedArticles.map(
    (article) => {
      const articleCategories = articleCategoryLinks
        .filter(
          (link) => link.article_id === article.id
        )
        .map((link) =>
          categoryMap.get(link.category_id)
        )
        .filter(
          (category): category is BlogCategory =>
            category !== undefined
        );

      const author: BlogAuthor =
        authorMap.get(article.author_id) ?? {
          id: article.author_id,
          name: "HackersHarbor Editorial",
          slug: "hackersharbor-editorial",
          bio: null,
          avatarUrl: null,
        };

      return {
        id: article.id,
        title: article.title,
        slug: article.slug,
        excerpt: article.excerpt ?? "",
        coverImage: article.cover_image_url ?? null,
        author,
        categories: articleCategories,
        readingTime: Math.max(
          1,
          Number(article.reading_time ?? 1)
        ),
        publishedAt:
          article.published_at ?? article.created_at,
        featured: article.featured ?? false,
      };
    }
  );

  // 6. Preserve the existing topic/category matching behavior.
  const categories = getCategoriesForTopic(topic);

  const relatedArticles = articles.filter((article) => {
    const articleCategorySlugs = article.categories.map(
      (category) => category.slug
    );

    const matchesTopic =
      articleCategorySlugs.includes(topic.slug);

    const matchesCategory = articleCategorySlugs.some(
      (categorySlug) =>
        topic.categorySlugs.includes(categorySlug)
    );

    return matchesTopic || matchesCategory;
  });

  return (
    <main className={styles.page}>
      <BlogHeader />

      <div className={styles.container}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/blog">Discover</Link>
          <span aria-hidden="true">/</span>
          <Link href="/blog/topics">Topics</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{topic.name}</span>
        </nav>

        <header className={styles.topicHeader}>
          <div className={styles.headerContent}>
            <span className={styles.eyebrow}>
              HACKERSHARBOR JOURNAL / TOPIC
            </span>

            <h1>{topic.name}</h1>

            <p className={styles.description}>
              {topic.description}
            </p>

            <div className={styles.topicMeta}>
              <span>
                {categories.length}{" "}
                {categories.length === 1
                  ? "subject area"
                  : "subject areas"}
              </span>

              <span aria-hidden="true">·</span>

              <span>
                {relatedArticles.length}{" "}
                {relatedArticles.length === 1
                  ? "related article"
                  : "related articles"}
              </span>
            </div>
          </div>

          <div
            className={styles.headerDecoration}
            aria-hidden="true"
          >
            <span className={styles.decorationCircle} />
            <span className={styles.decorationLine} />
            <span className={styles.decorationText}>
              EXPLORE / LEARN / BUILD
            </span>
          </div>
        </header>

        <section className={styles.subjectSection}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.sectionEyebrow}>
                RELATED SUBJECT AREAS
              </span>
              <h2>Explore connected fields</h2>
            </div>
          </div>

          <div className={styles.subjectList}>
            {categories.map((category) => (
              <div
                key={category.id}
                className={styles.subjectItem}
              >
                <span className={styles.subjectName}>
                  {category.name}
                </span>
                <span className={styles.subjectDescription}>
                  {category.description}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.articlesSection}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.sectionEyebrow}>
                JOURNAL COLLECTION
              </span>
              <h2>Articles about {topic.name}</h2>
            </div>

            <Link
              href="/blog"
              className={styles.backLink}
            >
              All articles
            </Link>
          </div>

          {relatedArticles.length > 0 ? (
            <div className={styles.articleGrid}>
              {relatedArticles.map((article, index) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <span className={styles.emptyMark}>—</span>

              <h3>Articles are coming soon</h3>

              <p>
                We haven't published an article specifically
                related to {topic.name} yet. Check back as the
                Journal grows.
              </p>

              <Link href="/blog">
                Explore all articles
              </Link>
            </div>
          )}
        </section>

        <section className={styles.directoryLink}>
          <div>
            <span className={styles.sectionEyebrow}>
              KEEP EXPLORING
            </span>
            <h2>Discover another subject</h2>
            <p>
              Browse the full HackersHarbor knowledge directory
              and find another topic to explore.
            </p>
          </div>

          <Link href="/blog/topics">
            Explore all topics
            <span aria-hidden="true">↗</span>
          </Link>
        </section>
      </div>

      <BlogFooter />
    </main>
  );
}
