import type { CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
} from "lucide-react";

import type { ArticleSummary } from "@/features/blog/domain/types";
import { formatArticleDate } from "@/lib/blog/utils";

import styles from "./blog-hero.module.css";

interface BlogHeroProps {
  article: ArticleSummary;
  latestArticles?: ArticleSummary[];
}

const CATEGORY_STYLE: Record<
  string,
  { color: string; glyph: string }
> = {
  python: { color: "#D99A00", glyph: "py" },
  sql: { color: "#0F9A9A", glyph: "SQL" },
  "artificial intelligence": {
    color: "#557C65",
    glyph: "AI",
  },
  "data engineering": {
    color: "#26734D",
    glyph: "ETL",
  },
  programming: {
    color: "#E0662B",
    glyph: "{ }",
  },
  cybersecurity: {
    color: "#E5484D",
    glyph: "SEC",
  },
  "web development": {
    color: "#2E9E5B",
    glyph: "</>",
  },
};

const FALLBACK = {
  color: "#26734D",
  glyph: "{ }",
};

function getCategoryStyle(name?: string) {
  return CATEGORY_STYLE[name?.toLowerCase() ?? ""] ?? FALLBACK;
}

export default function BlogHero({
  article,
  latestArticles = [],
}: BlogHeroProps) {
  const category = article.categories?.[0];
  const look = getCategoryStyle(category?.name);

  // Keep the hero resilient when older page versions do not pass
  // latestArticles, or when the data has not been populated yet.
  const stories = (Array.isArray(latestArticles) ? latestArticles : [])
    .filter((item) => item.id !== article.id)
    .slice(0, 4);

  return (
    <section className={styles.hero}>
      <div className={styles.heroInner}>
        <div className={styles.editorialMasthead}>
          <div className={styles.mastheadIdentity}>
            <span className={styles.mastheadEyebrow}>
              THE HACKERSHARBOR JOURNAL
            </span>

            <span className={styles.mastheadDivider} />

            <span className={styles.mastheadDescription}>
              Engineering · Technology · Ideas
            </span>
          </div>

          <span className={styles.mastheadEdition}>
            INDEPENDENT TECHNICAL PUBLICATION
          </span>
        </div>

        <div className={styles.heroIntroduction}>
          <div className={styles.introLabel}>
            <span className={styles.introLine} />
            BEYOND THE CODE
          </div>

          <h1 className={styles.heroTitle}>
            Engineering ideas.
            <span> Technical depth.</span>
            <br />
            Real-world perspectives.
          </h1>

          <p className={styles.heroDescription}>
            Explore the systems, technologies and ideas shaping
            modern engineering. Thoughtful tutorials, practical
            knowledge and perspectives from people who build
            technology.
          </p>

          <Link href="#latest" className={styles.exploreLink}>
            Explore the journal
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className={styles.editorialGrid}>
          <Link
            href={`/blog/${article.slug}`}
            className={styles.featuredCard}
            style={
              { "--cat": look.color } as CSSProperties
            }
          >
            <div className={styles.featuredVisual}>
              {article.coverImage ? (
                <img
                  className={styles.coverImage}
                  src={article.coverImage}
                  alt={`Cover for ${article.title}`}
                />
              ) : (
                <div
                  className={styles.coverFallback}
                  aria-hidden="true"
                >
                  <div className={styles.coverGrid} />
                  <span className={styles.coverGlyph}>
                    {look.glyph}
                  </span>
                </div>
              )}

              <span className={styles.featuredImageLabel}>
                HACKERSHARBOR JOURNAL
              </span>

              <span className={styles.featuredImageArrow}>
                <ArrowUpRight
                  size={20}
                  aria-hidden="true"
                />
              </span>
            </div>

            <div className={styles.featuredBody}>
              <div className={styles.featuredTopline}>
                <span className={styles.featuredBadge}>
                  EDITOR&apos;S FEATURE
                </span>

                <span className={styles.featuredCategory}>
                  {category?.name ?? "Technology"}
                </span>
              </div>

              <h2 className={styles.featuredTitle}>
                {article.title}
              </h2>

              {article.excerpt && (
                <p className={styles.featuredExcerpt}>
                  {article.excerpt}
                </p>
              )}

              <div className={styles.featuredFooter}>
                <div className={styles.featuredMeta}>
                  <span>
                    <Clock3
                      size={14}
                      aria-hidden="true"
                    />
                    {article.readingTime} min read
                  </span>

                  <span>
                    {formatArticleDate(article.publishedAt)}
                  </span>
                </div>

                <span className={styles.readStory}>
                  Read story
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                  />
                </span>
              </div>
            </div>
          </Link>

          <aside
            className={styles.latestPanel}
            aria-labelledby="hero-latest-heading"
          >
            <div className={styles.latestHeading}>
              <div>
                <span className={styles.latestEyebrow}>
                  FRESH FROM THE JOURNAL
                </span>

                <h2
                  id="hero-latest-heading"
                  className={styles.latestTitle}
                >
                  Latest stories
                </h2>
              </div>

              <span className={styles.latestCount}>
                {String(stories.length).padStart(2, "0")}
              </span>
            </div>

            {stories.length > 0 ? (
              <div className={styles.latestList}>
                {stories.map((story, index) => {
                  const storyCategory = story.categories?.[0];

                  return (
                    <Link
                      key={story.id}
                      href={`/blog/${story.slug}`}
                      className={styles.latestStory}
                    >
                      <div className={styles.latestStoryNumber}>
                        {String(index + 1).padStart(2, "0")}
                      </div>

                      <div className={styles.latestStoryContent}>
                        <span className={styles.latestCategory}>
                          {storyCategory?.name ?? "Technology"}
                        </span>

                        <h3 className={styles.latestStoryTitle}>
                          {story.title}
                        </h3>

                        <div className={styles.latestMeta}>
                          <span>
                            {formatArticleDate(story.publishedAt)}
                          </span>

                          <span className={styles.latestMetaDot} />

                          <span>
                            {story.readingTime} min read
                          </span>
                        </div>
                      </div>

                      <ArrowUpRight
                        className={styles.latestArrow}
                        size={16}
                        aria-hidden="true"
                      />
                    </Link>
                  );
                })}
              </div>
            ) : (
              <p className={styles.latestEmpty}>
                More stories are on their way.
              </p>
            )}

            <Link
              href="#latest"
              className={styles.viewAllLink}
            >
              View all articles
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </aside>
        </div>

        <div className={styles.heroBottomRule}>
          <span>BUILT FOR THE CURIOUS</span>
          <span>IDEAS WORTH EXPLORING</span>
        </div>
      </div>
    </section>
  );
}
