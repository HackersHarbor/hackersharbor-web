
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import BlogHeader from "@/components/blog/BlogHeader";
import BlogFooter from "@/components/blog/BlogFooter";
import ArticleCard from "@/components/blog/ArticleCard";

import { createSupabasePublicClient } from "@/lib/blog/supabase-public";
import { formatArticleDate } from "@/lib/blog/utils";
import type { ArticleSummary } from "@/features/blog/domain/types";

import styles from "./category-page.module.css";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

interface JournalCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
}

interface JournalArticleRow {
  id: string;
  author_id: string | null;
  title: string;
  slug: string;
  excerpt: string | null;
  cover_image_url: string | null;
  reading_time: number | null;
  featured: boolean | null;
  published_at: string | null;
  created_at: string;
}

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const supabase = createSupabasePublicClient();

  const { data: category, error } = await supabase
    .from("journal_categories")
    .select("name, slug, description")
    .eq("slug", slug)
    .maybeSingle();

  if (error || !category) {
    return {
      title: "Category Not Found | HackersHarbor Journal",
      robots: { index: false, follow: false },
    };
  }

  const title = `${category.name} | HackersHarbor Journal`;
  const description =
    category.description?.trim() ||
    `Explore articles, practical insights, and technical perspectives about ${category.name}.`;

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");
  const canonicalUrl = siteUrl
    ? `${siteUrl}/blog/category/${category.slug}`
    : undefined;

  return {
    title,
    description,
    alternates: canonicalUrl ? { canonical: canonicalUrl } : undefined,
    openGraph: {
      title,
      description,
      type: "website",
      siteName: "HackersHarbor Journal",
      url: canonicalUrl,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: { index: true, follow: true },
  };
}

export default async function CategoryPage({
  params,
}: CategoryPageProps) {
  const { slug } = await params;
  const supabase = createSupabasePublicClient();

  const { data: category, error: categoryError } = await supabase
    .from("journal_categories")
    .select("id, name, slug, description")
    .eq("slug", slug)
    .maybeSingle();

  if (categoryError) {
    console.error("Journal category loading error:", categoryError);
    throw new Error("Unable to load this journal category.");
  }

  if (!category) notFound();

  const { data: articleCategoryRows, error: relationError } =
    await supabase
      .from("journal_article_categories")
      .select("article_id")
      .eq("category_id", category.id);

  if (relationError) {
    console.error("Category article loading error:", relationError);
    throw new Error("Unable to load category articles.");
  }

  const articleIds = [
    ...new Set((articleCategoryRows ?? []).map((row) => row.article_id)),
  ];

  let publishedArticles: JournalArticleRow[] = [];

  if (articleIds.length > 0) {
    const { data, error } = await supabase
      .from("journal_articles")
      .select(
        "id, author_id, title, slug, excerpt, cover_image_url, reading_time, featured, published_at, created_at"
      )
      .in("id", articleIds)
      .eq("status", "published")
      .not("published_at", "is", null)
      .order("published_at", { ascending: false });

    if (error) {
      console.error("Journal articles loading error:", error);
      throw new Error("Unable to load published articles.");
    }

    publishedArticles = (data ?? []) as JournalArticleRow[];
  }

  const publishedIds = publishedArticles.map((article) => article.id);

  let articleCategoryLinks: {
    article_id: string;
    category_id: string;
  }[] = [];

  if (publishedIds.length > 0) {
    const { data, error } = await supabase
      .from("journal_article_categories")
      .select("article_id, category_id")
      .in("article_id", publishedIds);

    if (error) {
      console.error("Article category mapping error:", error);
      throw new Error("Unable to load article categories.");
    }

    articleCategoryLinks = data ?? [];
  }

  const { data: allCategories, error: allCategoriesError } =
    await supabase
      .from("journal_categories")
      .select("id, name, slug, description")
      .order("name", { ascending: true });

  if (allCategoriesError) {
    console.error("Journal categories loading error:", allCategoriesError);
    throw new Error("Unable to load journal categories.");
  }

  const categoryMap = new Map<string, JournalCategory>(
    (allCategories ?? []).map((item) => [
      item.id,
      {
        id: item.id,
        name: item.name,
        slug: item.slug,
        description: item.description ?? "",
      },
    ])
  );

  const articles: ArticleSummary[] = publishedArticles.map((article) => {
    const articleCategories = articleCategoryLinks
      .filter((link) => link.article_id === article.id)
      .map((link) => categoryMap.get(link.category_id))
      .filter(
        (item): item is JournalCategory => item !== undefined
      );

    return {
      id: article.id,
      title: article.title,
      slug: article.slug,
      excerpt: article.excerpt ?? "",
      coverImage: article.cover_image_url ?? null,
      author: {
        id: article.author_id ?? "",
        name: "HackersHarbor Editorial",
        slug: "hackersharbor-editorial",
        bio: "Editorial team",
        avatarUrl: null,
      },
      categories: articleCategories,
      readingTime: Math.max(1, Number(article.reading_time ?? 1)),
      publishedAt: article.published_at ?? article.created_at,
      featured: article.featured ?? false,
    };
  });

  const otherCategories = (allCategories ?? []).filter(
    (item) => item.slug !== category.slug
  );

  const isPython = category.slug === "python";

  const categoryDescription =
    isPython
      ? "Guido van Rossum began working on Python in the late 1980s as a successor to the ABC programming language. Python 3.0, released in 2008, was a major revision and not completely backward-compatible with earlier versions."
      : category.description?.trim() ||
        `Explore articles, practical insights, and technical perspectives about ${category.name}.`;

  const publishedDate = articles[0]?.publishedAt
    ? formatArticleDate(articles[0].publishedAt)
    : "Explore the Journal";

  const relatedArticles = articles.slice(0, 3);
  const continueReading = articles.slice(0, 2);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");
  const categoryUrl = siteUrl
    ? `${siteUrl}/blog/category/${category.slug}`
    : `/blog/category/${category.slug}`;

  if (!isPython) {
    return (
      <main className={styles.page}>
        <BlogHeader />

        <section className={styles.container}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/blog">Journal</Link>
            <span>/</span>
            <span>{category.name}</span>
          </nav>

          <header className={styles.categoryHeader}>
            <div className={styles.headerContent}>
              <span className={styles.eyebrow}>
                HACKERSHARBOR JOURNAL
              </span>
              <h1>{category.name}</h1>
              <p className={styles.description}>
                {categoryDescription}
              </p>
              <div className={styles.categoryStats}>
                <span className={styles.count}>
                  {articles.length.toString().padStart(2, "0")}
                </span>
                <span className={styles.countLabel}>
                  {articles.length === 1 ? "ARTICLE" : "ARTICLES"}
                </span>
              </div>
            </div>
          </header>

          <section className={styles.articlesSection}>
            <div className={styles.sectionHeading}>
              <div>
                <span className={styles.sectionEyebrow}>
                  CATEGORY COLLECTION
                </span>
                <h2>Articles in {category.name}</h2>
              </div>
              <Link href="/blog" className={styles.backLink}>
                ← All articles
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
                <h3>No articles in this category yet</h3>
                <p>New articles will appear here when published.</p>
                <Link href="/blog">Explore all articles →</Link>
              </div>
            )}
          </section>

          <section className={styles.exploreSection}>
            <div>
              <span className={styles.sectionEyebrow}>DISCOVER MORE</span>
              <h2>Explore other topics</h2>
              <p>Browse other areas of the HackersHarbor Journal.</p>
            </div>
            <div className={styles.categoryLinks}>
              {otherCategories.map((item) => (
                <Link
                  key={item.id}
                  href={`/blog/category/${item.slug}`}
                  className={styles.categoryLink}
                >
                  <span>{item.name}</span>
                  <span>↗</span>
                </Link>
              ))}
            </div>
          </section>
        </section>

        <BlogFooter />
      </main>
    );
  }

  return (
    <main className={`${styles.page} ${styles.pythonPage}`}>
      <BlogHeader />

      <div className={styles.container}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/blog">Journal</Link>
          <span>/</span>
          <Link href="/blog/category/python">Python</Link>
          <span>/</span>
          <span aria-current="page">Python</span>
        </nav>

        <header className={styles.pythonHeader}>
          <span className={styles.eyebrow}>HACKERSHARBOR JOURNAL</span>

          <Link
            href="/blog/category/python"
            className={styles.pythonBadge}
          >
            <span />
            Python
          </Link>

          <h1>Python</h1>

          <p className={styles.pythonDescription}>
            {categoryDescription}
          </p>

          <div className={styles.pythonMeta}>
            <Link
              href="/blog/author/hackersharbor-editorial"
              className={styles.authorMeta}
            >
              <span className={styles.avatar}>H</span>
              <span>
                <strong>HackersHarbor Editorial</strong>
                <small>Editorial team</small>
              </span>
            </Link>

            <span className={styles.metaDivider} />

            <span className={styles.metaItem}>
              <span aria-hidden="true">▣</span>
              {publishedDate}
            </span>

            <span className={styles.metaDivider} />

            <span className={styles.metaItem}>
              <span aria-hidden="true">◷</span>
              1 min read
            </span>
          </div>
        </header>

        <section className={styles.pythonBanner} aria-label="Python programming">
          <div className={styles.bannerGrid} />
          <div className={styles.bannerWaves} />

          <div className={styles.bannerCopy}>
            <span className={styles.bannerLabel}>PROGRAMMING</span>
            <h2>Python</h2>
            <p>
              A beginner-friendly, powerful
              <br />
              and versatile programming language.
            </p>
            <span className={styles.bannerUnderline} />
          </div>

          <div className={styles.pythonArtwork} aria-hidden="true">
            <div className={styles.codeWindow}>
              <div className={styles.windowTop}>
                <i />
                <i />
                <i />
              </div>
              <div className={styles.codeLines}>
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>
            <div className={styles.pythonMark}>
              <span className={styles.pythonTop}>
                <i />
              </span>
              <span className={styles.pythonBottom}>
                <i />
              </span>
            </div>
            <div className={styles.bannerCodeIcon}>&lt;/&gt;</div>
            <div className={styles.bannerGear}>⚙</div>
            <div className={styles.bannerChart}>
              <i />
              <i />
              <i />
            </div>
          </div>
        </section>

        <div className={styles.editorialLayout}>
          <aside className={styles.tableOfContents}>
            <span className={styles.asideHeading}>ON THIS PAGE</span>

            <nav>
              <a className={styles.activeToc} href="#introduction">
                <span />
                Introduction
              </a>
              <a href="#key-features">Key features</a>
              <a href="#history">History</a>
              <a href="#why-python">Why Python</a>
              <a href="#use-cases">Use cases</a>
              <a href="#next-steps">Next steps</a>
            </nav>

            <div className={styles.progressBlock}>
              <span className={styles.asideHeading}>
                READING PROGRESS
              </span>
              <strong>0% complete</strong>
              <div className={styles.progressTrack}>
                <span />
              </div>
            </div>
          </aside>

          <article className={styles.pythonArticle}>
            <section id="introduction" className={styles.contentSection}>
              <h2>Introduction</h2>
              <p>
                Python is a high-level, general-purpose programming
                language that emphasizes code readability, simplicity,
                and ease of writing. It has a large ecosystem, a
                batteries-included standard library, and an active
                community, making it a popular choice for beginners
                and professionals alike.
              </p>

              <div className={styles.takeaway}>
                <div className={styles.takeawayIcon}>
                  <span className={styles.miniPythonTop} />
                  <span className={styles.miniPythonBottom} />
                </div>
                <div>
                  <strong>Key takeaway</strong>
                  <p>
                    Python is simple, powerful, and widely used for web
                    development, data analysis, automation, and
                    artificial intelligence.
                  </p>
                </div>
              </div>
            </section>

            <section id="key-features" className={styles.contentSection}>
              <h2>Key features of Python</h2>
              <p>
                Python’s design philosophy focuses on readability and
                developer productivity. Here are some of its core
                strengths:
              </p>

              <div className={styles.featureGrid}>
                <div className={styles.featureCard}>
                  <span className={`${styles.featureIcon} ${styles.green}`}>&lt;/&gt;</span>
                  <strong>Easy to learn</strong>
                  <p>Clean and readable syntax.</p>
                </div>
                <div className={styles.featureCard}>
                  <span className={`${styles.featureIcon} ${styles.yellow}`}>▱</span>
                  <strong>Versatile</strong>
                  <p>Used in web, data, AI and more.</p>
                </div>
                <div className={styles.featureCard}>
                  <span className={`${styles.featureIcon} ${styles.blue}`}>ϟ</span>
                  <strong>Large ecosystem</strong>
                  <p>A huge collection of libraries.</p>
                </div>
                <div className={styles.featureCard}>
                  <span className={`${styles.featureIcon} ${styles.purple}`}>♧</span>
                  <strong>Strong community</strong>
                  <p>Active, helpful and global support.</p>
                </div>
              </div>
            </section>

            <section id="history" className={styles.contentSection}>
              <h2>A brief history</h2>
              <p>
                Python was created by Guido van Rossum in the late
                1980s and first released in 1991. It has since grown
                into one of the world’s most popular programming
                languages, with a thriving ecosystem and regular
                updates.
              </p>
            </section>

            <section id="why-python" className={styles.contentSection}>
              <h2>Why Python?</h2>
              <p>
                Python lets developers focus on solving problems
                instead of dealing with unnecessarily complicated
                syntax. Its readable structure, extensive libraries
                and cross-platform support make it useful for projects
                of many different sizes.
              </p>
            </section>

            <section id="use-cases" className={styles.contentSection}>
              <h2>Where is Python used?</h2>
              <p>
                Python powers web applications, automation scripts,
                scientific computing, data analysis, machine learning,
                artificial intelligence and many other technologies.
              </p>
            </section>

            <section id="next-steps" className={styles.contentSection}>
              <h2>Next steps</h2>
              <p>
                Start with variables, data types, conditions, loops
                and functions. Build small programs, experiment with
                examples, and gradually move towards real-world
                projects.
              </p>
              <Link href="/practice/python" className={styles.learnLink}>
                Start learning Python <span>↗</span>
              </Link>
            </section>
          </article>

          <aside className={styles.articleSidebar}>
            <section className={styles.authorCard}>
              <div className={styles.sidebarCardHeading}>
                <span className={styles.avatar}>H</span>
                <div>
                  <small>ABOUT THE AUTHOR</small>
                  <strong>HackersHarbor Editorial</strong>
                  <span>Editorial team</span>
                </div>
              </div>
              <p>
                A team of writers, engineers and educators sharing
                practical knowledge on technology and engineering.
              </p>
            </section>

            <section className={styles.detailsCard}>
              <h3>ARTICLE DETAILS</h3>
              <div>
                <span>▣</span>
                Published
                <strong>{publishedDate}</strong>
              </div>
              <div>
                <span>◷</span>
                Reading time
                <strong>1 min read</strong>
              </div>
              <div>
                <span>◆</span>
                Category
                <Link href="/blog/category/python">Python</Link>
              </div>
            </section>

            <section className={styles.shareCard}>
              <h3>SHARE THIS ARTICLE</h3>
              <div className={styles.shareLinks}>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(categoryUrl)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Share on LinkedIn"
                >
                  in
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(categoryUrl)}&text=${encodeURIComponent("Explore Python on HackersHarbor Journal")}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Share on X"
                >
                  𝕏
                </a>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(`Python - HackersHarbor Journal ${categoryUrl}`)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Share on WhatsApp"
                >
                  ◉
                </a>
              </div>
            </section>

            <section className={styles.relatedSidebar}>
              <div className={styles.relatedSidebarHeading}>
                <h3>RELATED ARTICLES</h3>
                <Link href="/blog">View all ↗</Link>
              </div>

              {relatedArticles.length > 0 ? (
                relatedArticles.map((article, index) => (
                  <Link
                    key={article.id}
                    href={`/blog/${article.slug}`}
                    className={styles.relatedMiniCard}
                  >
                    <span className={styles.miniArticleIcon}>
                      {index === 0 ? "Py" : "</>"}
                    </span>
                    <span>
                      <strong>{article.title}</strong>
                      <small>
                        Python <i>·</i> {article.readingTime} min read
                      </small>
                    </span>
                    <span className={styles.miniArrow}>↗</span>
                  </Link>
                ))
              ) : (
                <p className={styles.noRelated}>
                  New Python articles are coming soon.
                </p>
              )}
            </section>
          </aside>
        </div>

        <section className={styles.continueSection}>
          <h2>Continue reading</h2>

          <div className={styles.continueGrid}>
            {continueReading.length > 0 ? (
              continueReading.map((article, index) => (
                <Link
                  key={article.id}
                  href={`/blog/${article.slug}`}
                  className={`${styles.continueCard} ${
                    index === 1 ? styles.continueYellow : ""
                  }`}
                >
                  <span className={styles.continueCategory}>PYTHON</span>
                  <strong>{article.title}</strong>
                  <p>{article.excerpt}</p>
                  <span className={styles.continueArrow}>↗</span>
                  <span className={styles.continueArtwork}>
                    {index === 0 ? "Py" : "</>"}
                  </span>
                </Link>
              ))
            ) : (
              <p className={styles.noRelated}>
                More Python articles will appear here as they are published.
              </p>
            )}
          </div>
        </section>

        <section className={styles.otherTopics}>
          <span className={styles.sectionEyebrow}>EXPLORE MORE</span>
          <div className={styles.otherTopicLinks}>
            {otherCategories.map((item) => (
              <Link
                key={item.id}
                href={`/blog/category/${item.slug}`}
              >
                {item.name} ↗
              </Link>
            ))}
          </div>
        </section>
      </div>

      <BlogFooter />
    </main>
  );
}
