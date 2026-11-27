
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  Clock3,
  Link2,
  MessageCircle,
  Tag,
} from "lucide-react";
import { notFound } from "next/navigation";

import BlogHeader from "@/components/blog/BlogHeader";
import BlogFooter from "@/components/blog/BlogFooter";
import ArticleReadingContent from "@/components/blog/ArticleReadingContent";
import ArticleReadingExperience from "@/components/blog/ArticleReadingExperience";
import ArticleViewTracker from "@/components/blog/ArticleViewTracker";

import { createSupabaseServerClient } from "@/lib/navigator/supabase-server";
import { formatArticleDate } from "@/lib/blog/utils";

import styles from "./article-page.module.css";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

interface JournalCategory {
  id: string;
  name: string;
  slug: string;
}

interface JournalArticle {
  id: string;
  author_id: string | null;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  cover_image_url: string | null;
  reading_time: number | null;
  featured: boolean | null;
  published_at: string | null;
  created_at: string;
}

interface RelatedArticleRow {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  reading_time: number | null;
}

interface ArticleSummary {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  readingTime: number;
  categories: JournalCategory[];
}

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createSupabaseServerClient();

  const { data: article, error } = await supabase
    .from("journal_articles")
    .select("title, slug, excerpt, cover_image_url, published_at")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (error || !article) {
    return {
      title: "Article Not Found | HackersHarbor Journal",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = `${article.title} | HackersHarbor Journal`;

  const description =
    article.excerpt?.trim() ||
    `Read ${article.title} on HackersHarbor Journal. Explore practical engineering, programming, data and technology insights.`;

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");

  const canonicalUrl = siteUrl
    ? `${siteUrl}/blog/${article.slug}`
    : undefined;

  const generatedOgImage = siteUrl
    ? `${siteUrl}/blog/${article.slug}/og`
    : `/blog/${article.slug}/og`;

  const socialImage = article.cover_image_url || generatedOgImage;

  return {
    title,
    description,
    alternates: canonicalUrl ? { canonical: canonicalUrl } : undefined,
    openGraph: {
      title,
      description,
      type: "article",
      siteName: "HackersHarbor Journal",
      url: canonicalUrl,
      ...(article.published_at
        ? { publishedTime: article.published_at }
        : {}),
      images: [
        {
          url: socialImage,
          alt: article.title,
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function ArticlePage({
  params,
}: ArticlePageProps) {
  const { slug } = await params;
  const supabase = await createSupabaseServerClient();

  const { data: articleData, error: articleError } = await supabase
    .from("journal_articles")
    .select(`
      id,
      author_id,
      title,
      slug,
      excerpt,
      content,
      cover_image_url,
      reading_time,
      featured,
      published_at,
      created_at
    `)
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (articleError) {
    console.error("Journal article loading error:", articleError);
    throw new Error("Unable to load this journal article.");
  }

  if (!articleData) {
    notFound();
  }

  const article = articleData as JournalArticle;

  // Load article categories.
  const { data: categoryRelations, error: categoryRelationsError } =
    await supabase
      .from("journal_article_categories")
      .select("category_id")
      .eq("article_id", article.id);

  if (categoryRelationsError) {
    console.error(
      "Journal article category loading error:",
      categoryRelationsError
    );
    throw new Error("Unable to load this article's categories.");
  }

  const categoryIds = [
    ...new Set(
      (categoryRelations ?? []).map((relation) => relation.category_id)
    ),
  ];

  let categories: JournalCategory[] = [];

  if (categoryIds.length > 0) {
    const { data: categoryData, error: categoriesError } = await supabase
      .from("journal_categories")
      .select("id, name, slug")
      .in("id", categoryIds);

    if (categoriesError) {
      console.error("Journal categories loading error:", categoriesError);
      throw new Error("Unable to load this article's categories.");
    }

    categories = (categoryData ?? []) as JournalCategory[];
  }

  // Load other published articles.
  const { data: relatedData, error: relatedError } = await supabase
    .from("journal_articles")
    .select("id, title, slug, excerpt, reading_time")
    .eq("status", "published")
    .neq("id", article.id)
    .not("published_at", "is", null)
    .order("published_at", { ascending: false })
    .limit(3);

  if (relatedError) {
    console.error("Related journal articles loading error:", relatedError);
    throw new Error("Unable to load related journal articles.");
  }

  const relatedRows = (relatedData ?? []) as RelatedArticleRow[];
  const relatedIds = relatedRows.map((item) => item.id);

  // Resolve categories for related articles.
  let relatedCategories: {
    article_id: string;
    category_id: string;
  }[] = [];

  if (relatedIds.length > 0) {
    const { data: relationData, error: relatedCategoryError } =
      await supabase
        .from("journal_article_categories")
        .select("article_id, category_id")
        .in("article_id", relatedIds);

    if (relatedCategoryError) {
      console.error(
        "Related article category mapping error:",
        relatedCategoryError
      );
      throw new Error("Unable to load related article categories.");
    }

    relatedCategories = relationData ?? [];
  }

  const allRelatedCategoryIds = [
    ...new Set(relatedCategories.map((item) => item.category_id)),
  ];

  let relatedCategoryRecords: JournalCategory[] = [];

  if (allRelatedCategoryIds.length > 0) {
    const { data: categoryData, error: relatedCategoriesError } =
      await supabase
        .from("journal_categories")
        .select("id, name, slug")
        .in("id", allRelatedCategoryIds);

    if (relatedCategoriesError) {
      console.error(
        "Related categories loading error:",
        relatedCategoriesError
      );
      throw new Error("Unable to load related article categories.");
    }

    relatedCategoryRecords = (categoryData ?? []) as JournalCategory[];
  }

  const relatedArticles: ArticleSummary[] = relatedRows.map((item) => {
    const articleCategoryIds = relatedCategories
      .filter((relation) => relation.article_id === item.id)
      .map((relation) => relation.category_id);

    return {
      id: item.id,
      title: item.title,
      slug: item.slug,
      excerpt: item.excerpt ?? "",
      readingTime: Math.max(1, Number(item.reading_time ?? 1)),
      categories: relatedCategoryRecords.filter((category) =>
        articleCategoryIds.includes(category.id)
      ),
    };
  });

  const primaryCategory = categories[0];

  // Existing editorial author fallback.
  const author = {
    name: "HackersHarbor Editorial",
    slug: "hackersharbor-editorial",
    bio: "Contributor at HackersHarbor.",
    avatarUrl: null as string | null,
  };

  const readingTime = Math.max(1, Number(article.reading_time ?? 1));
  const publishedAt = article.published_at ?? article.created_at;

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");

  const articleUrl = siteUrl
    ? `${siteUrl}/blog/${article.slug}`
    : `/blog/${article.slug}`;

  const blogUrl = siteUrl ? `${siteUrl}/blog` : undefined;

  const encodedArticleUrl = encodeURIComponent(articleUrl);
  const encodedArticleTitle = encodeURIComponent(article.title);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt?.trim() || article.title,
    datePublished: publishedAt,
    ...(articleUrl
      ? {
          url: articleUrl,
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": articleUrl,
          },
        }
      : {}),
    ...(article.cover_image_url
      ? { image: [article.cover_image_url] }
      : {}),
    author: {
      "@type": "Organization",
      name: author.name,
    },
    publisher: {
      "@type": "Organization",
      name: "HackersHarbor",
    },
    articleSection: categories.map((category) => category.name),
    inLanguage: "en",
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Blog",
        ...(blogUrl ? { item: blogUrl } : {}),
      },
      ...(primaryCategory
        ? [
            {
              "@type": "ListItem",
              position: 2,
              name: primaryCategory.name,
              ...(siteUrl
                ? {
                    item: `${siteUrl}/blog/category/${primaryCategory.slug}`,
                  }
                : {}),
            },
            {
              "@type": "ListItem",
              position: 3,
              name: article.title,
              ...(articleUrl ? { item: articleUrl } : {}),
            },
          ]
        : [
            {
              "@type": "ListItem",
              position: 2,
              name: article.title,
              ...(articleUrl ? { item: articleUrl } : {}),
            },
          ]),
    ],
  };

  return (
    <main className={styles.page}>
      <BlogHeader />

      <ArticleViewTracker slug={article.slug} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className={styles.readingShell}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/blog">Journal</Link>
          <span aria-hidden="true">/</span>

          {primaryCategory && (
            <>
              <Link href={`/blog/category/${primaryCategory.slug}`}>
                {primaryCategory.name}
              </Link>
              <span aria-hidden="true">/</span>
            </>
          )}

          <span aria-current="page">{article.title}</span>
        </nav>

        {/* Article introduction */}
        <header className={styles.articleHeader}>
          <div className={styles.headerTopline}>
            <span className={styles.publicationLabel}>
              HACKERSHARBOR JOURNAL
            </span>

            {article.featured && (
              <span className={styles.featuredLabel}>
                FEATURED STORY
              </span>
            )}
          </div>

          <div className={styles.categoryList}>
            {categories.map((category) => (
              <Link
                key={category.id}
                className={styles.category}
                href={`/blog/category/${category.slug}`}
              >
                {category.name}
              </Link>
            ))}
          </div>

          <h1>{article.title}</h1>

          {article.excerpt?.trim() && (
            <p className={styles.excerpt}>{article.excerpt}</p>
          )}

          <div className={styles.metadata}>
            <div className={styles.author}>
              {author.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  className={styles.avatar}
                  src={author.avatarUrl}
                  alt=""
                />
              ) : (
                <span className={styles.avatarFallback}>
                  {author.name.charAt(0).toUpperCase()}
                </span>
              )}

              <div className={styles.authorDetails}>
                <Link href={`/blog/author/${author.slug}`}>
                  {author.name}
                </Link>
                <span>Editorial team</span>
              </div>
            </div>

            <span
              className={styles.metadataDivider}
              aria-hidden="true"
            />

            <div className={styles.articleStats}>
              <span className={styles.articleStat}>
                <CalendarDays size={15} aria-hidden="true" />
                {formatArticleDate(publishedAt)}
              </span>

              <span className={styles.statDot} aria-hidden="true">
                ·
              </span>

              <span className={styles.articleStat}>
                <Clock3 size={15} aria-hidden="true" />
                {readingTime} min read
              </span>
            </div>
          </div>
        </header>

        {/* Cover image */}
        <figure
          className={`${styles.cover} ${
            article.cover_image_url
              ? styles.coverWithImage
              : styles.coverFallback
          }`}
        >
          {article.cover_image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              className={styles.coverImage}
              src={article.cover_image_url}
              alt={`Cover image for ${article.title}`}
            />
          ) : (
            <>
              <div className={styles.coverPattern} />
              <span
                className={styles.coverInitial}
                aria-hidden="true"
              >
                {article.title.charAt(0).toUpperCase()}
              </span>
            </>
          )}

          <div className={styles.coverImageOverlay} />

          <figcaption className={styles.coverCaption}>
            <span>HACKERSHARBOR</span>
            <span aria-hidden="true">/</span>
            <span>JOURNAL</span>
          </figcaption>
        </figure>

        {/* Reading experience */}
        <ArticleReadingExperience readingTime={readingTime}>
          <div className={styles.articleLayout}>
            <article className={styles.articleBody}>
              <ArticleReadingContent content={article.content} />
              <aside
  className={styles.articleAdSpace}
  aria-label="Advertisement"
>
  <span className={styles.articleAdLabel}>
    Advertisement
  </span>

  <span className={styles.articleAdNote}>
    Reserved space · Ad provider not connected
  </span>
</aside>

              <div className={styles.articleEnd}>
                <span />
                <span>End of article</span>
                <span />
              </div>

              <section
                className={styles.authorBio}
                aria-label="About the author"
              >
                {author.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={author.avatarUrl}
                    alt=""
                    className={styles.bioAvatar}
                  />
                ) : (
                  <span className={styles.bioAvatarFallback}>
                    {author.name.charAt(0).toUpperCase()}
                  </span>
                )}

                <div className={styles.authorBioContent}>
                  <span className={styles.bioLabel}>
                    ABOUT THE AUTHOR
                  </span>
                  <h2>{author.name}</h2>
                  <p>{author.bio}</p>
                </div>
              </section>
            </article>

            {/* Right information rail */}
            <aside
              className={styles.articleSidebar}
              aria-label="Article information and sharing"
            >
              <section className={styles.sidebarCard}>
                <span className={styles.sidebarCardTitle}>
                  ABOUT THE AUTHOR
                </span>

                <div className={styles.sidebarAuthor}>
                  {author.avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={author.avatarUrl}
                      alt=""
                      className={styles.sidebarAvatar}
                    />
                  ) : (
                    <span className={styles.sidebarAvatarFallback}>
                      {author.name.charAt(0).toUpperCase()}
                    </span>
                  )}

                  <div>
                    <strong className={styles.sidebarAuthorName}>
                      {author.name}
                    </strong>
                    <span className={styles.sidebarAuthorRole}>
                      Editorial team
                    </span>
                  </div>
                </div>

                <p className={styles.sidebarDescription}>
                  {author.bio}
                </p>
              </section>

              <section className={styles.sidebarCard}>
                <h2 className={styles.sidebarCardTitle}>
                  ARTICLE DETAILS
                </h2>

                <div className={styles.sidebarMetaRow}>
                  <span>
                    <CalendarDays size={15} aria-hidden="true" />
                    Published
                  </span>
                  <strong>{formatArticleDate(publishedAt)}</strong>
                </div>

                <div className={styles.sidebarMetaRow}>
                  <span>
                    <Clock3 size={15} aria-hidden="true" />
                    Reading time
                  </span>
                  <strong>{readingTime} min read</strong>
                </div>

                {primaryCategory && (
                  <div className={styles.sidebarMetaRow}>
                    <span>
                      <Tag size={15} aria-hidden="true" />
                      Category
                    </span>
                    <Link
                      href={`/blog/category/${primaryCategory.slug}`}
                      className={styles.sidebarCategory}
                    >
                      {primaryCategory.name}
                    </Link>
                  </div>
                )}
              </section>

              <section className={styles.sidebarCard}>
                <h2 className={styles.sidebarCardTitle}>
                  SHARE THIS ARTICLE
                </h2>

                <div className={styles.shareLinks}>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodedArticleUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.shareLink}
                    aria-label="Share on Facebook"
                    title="Share on Facebook"
                  >
                    <span aria-hidden="true">f</span>
                  </a>

                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedArticleUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.shareLink}
                    aria-label="Share on LinkedIn"
                    title="Share on LinkedIn"
                  >
                    <span aria-hidden="true">in</span>
                  </a>

                  <a
                    href={`https://twitter.com/intent/tweet?url=${encodedArticleUrl}&text=${encodedArticleTitle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.shareLink}
                    aria-label="Share on X"
                    title="Share on X"
                  >
                    <span aria-hidden="true">𝕏</span>
                  </a>

                  <a
                    href={`https://wa.me/?text=${encodedArticleTitle}%20${encodedArticleUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.shareLink}
                    aria-label="Share on WhatsApp"
                    title="Share on WhatsApp"
                  >
                    <MessageCircle size={19} />
                  </a>

                  <a
                    href={`mailto:?subject=${encodedArticleTitle}&body=${encodedArticleUrl}`}
                    className={styles.shareLink}
                    aria-label="Share by email"
                    title="Share by email"
                  >
                    <Link2 size={19} />
                  </a>
                </div>
              </section>

              {relatedArticles.length > 0 && (
                <section className={styles.sidebarRelated}>
                  <div className={styles.sidebarRelatedHeading}>
                    <h2>RELATED ARTICLES</h2>
                    <Link href="/blog">
                      View all <ArrowUpRight size={13} />
                    </Link>
                  </div>

                  <div className={styles.sidebarRelatedList}>
                    {relatedArticles.slice(0, 3).map((related) => (
                      <Link
                        key={related.id}
                        href={`/blog/${related.slug}`}
                        className={styles.sidebarRelatedLink}
                      >
                        <span className={styles.sidebarRelatedIcon}>
                          <Tag size={18} aria-hidden="true" />
                        </span>

                        <span className={styles.sidebarRelatedText}>
                          <strong>{related.title}</strong>
                          <span>
                            {related.categories[0]?.name || "Journal"}
                            <span aria-hidden="true"> · </span>
                            {related.readingTime} min read
                          </span>
                        </span>

                        <ArrowUpRight
                          size={16}
                          className={styles.sidebarRelatedArrow}
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </aside>
          </div>
        </ArticleReadingExperience>

        {/* Continue reading */}
        <section className={styles.related}>
          <div className={styles.relatedHeading}>
            <div>
              <span className={styles.sectionEyebrow}>
                THE EDITOR&apos;S PICKS
              </span>
              <h2>Continue reading</h2>
              <p>
                More ideas, guides and perspectives from the Journal.
              </p>
            </div>

            <Link href="/blog" className={styles.viewAllLink}>
              Explore all articles
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          {relatedArticles.length > 0 ? (
            <div className={styles.relatedGrid}>
              {relatedArticles.map((related, index) => (
                <Link
                  key={related.id}
                  href={`/blog/${related.slug}`}
                  className={styles.relatedCard}
                >
                  <span className={styles.relatedCardTopline}>
                    <span className={styles.relatedCategory}>
                      {related.categories[0]?.name || "Journal"}
                    </span>
                    <span className={styles.relatedIndex}>
                      0{index + 1}
                    </span>
                  </span>

                  <h3>{related.title}</h3>

                  {related.excerpt && <p>{related.excerpt}</p>}

                  <span className={styles.relatedMeta}>
                    <span>{related.readingTime} min read</span>
                    <span
                      className={styles.relatedArrow}
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <p className={styles.noRelated}>
              You&apos;re all caught up. Explore the Journal for more articles.
            </p>
          )}
        </section>
      </div>

      <BlogFooter />
    </main>
  );
}
