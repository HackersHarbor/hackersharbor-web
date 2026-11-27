
import styles from "./blog-loading.module.css";

function Skeleton({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      className={`${styles.skeleton} ${className}`}
      aria-hidden="true"
    />
  );
}

function ArticleCardSkeleton() {
  return (
    <article className={styles.articleCard}>
      <Skeleton className={styles.articleImage} />

      <div className={styles.articleContent}>
        <Skeleton className={styles.category} />
        <Skeleton className={styles.title} />
        <Skeleton className={styles.titleShort} />
        <Skeleton className={styles.excerpt} />
        <Skeleton className={styles.excerptShort} />

        <div className={styles.articleFooter}>
          <div className={styles.author}>
            <Skeleton className={styles.avatar} />
            <div className={styles.authorDetails}>
              <Skeleton className={styles.authorName} />
              <Skeleton className={styles.date} />
            </div>
          </div>

          <Skeleton className={styles.readingTime} />
        </div>
      </div>
    </article>
  );
}

export default function BlogLoading() {
  return (
    <div
      className={styles.loadingPage}
      role="status"
      aria-label="Loading blog articles"
    >
      <span className={styles.srOnly}>
        Loading blog articles...
      </span>

      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Skeleton className={styles.logo} />

          <nav className={styles.navigation}>
            <Skeleton className={styles.navItem} />
            <Skeleton className={styles.navItem} />
            <Skeleton className={styles.navItem} />
          </nav>

          <Skeleton className={styles.headerAction} />
        </div>
      </header>

      <main className={styles.main}>
        {/* Featured article */}
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <Skeleton className={styles.heroEyebrow} />
            <Skeleton className={styles.heroTitle} />
            <Skeleton className={styles.heroTitleSecond} />
            <Skeleton className={styles.heroDescription} />
            <Skeleton className={styles.heroDescriptionShort} />

            <div className={styles.heroMeta}>
              <Skeleton className={styles.avatar} />
              <Skeleton className={styles.metaText} />
              <Skeleton className={styles.metaTextShort} />
            </div>

            <Skeleton className={styles.heroButton} />
          </div>

          <Skeleton className={styles.heroImage} />
        </section>

        {/* Categories */}
        <section className={styles.categories}>
          <Skeleton className={styles.sectionLabel} />

          <div className={styles.categoryList}>
            <Skeleton className={styles.categoryPill} />
            <Skeleton className={styles.categoryPill} />
            <Skeleton className={styles.categoryPill} />
            <Skeleton className={styles.categoryPill} />
            <Skeleton className={styles.categoryPill} />
          </div>
        </section>

        {/* Trending articles */}
        <section className={styles.articleSection}>
          <div className={styles.sectionHeader}>
            <div>
              <Skeleton className={styles.sectionTitle} />
              <Skeleton className={styles.sectionSubtitle} />
            </div>
            <Skeleton className={styles.sectionLink} />
          </div>

          <div className={styles.articleGrid}>
            <ArticleCardSkeleton />
            <ArticleCardSkeleton />
            <ArticleCardSkeleton />
          </div>
        </section>

        {/* Latest articles */}
        <section className={styles.articleSection}>
          <div className={styles.sectionHeader}>
            <div>
              <Skeleton className={styles.sectionTitle} />
              <Skeleton className={styles.sectionSubtitle} />
            </div>
            <Skeleton className={styles.sectionLink} />
          </div>

          <div className={styles.articleGrid}>
            <ArticleCardSkeleton />
            <ArticleCardSkeleton />
            <ArticleCardSkeleton />
          </div>
        </section>

        {/* Newsletter */}
        <section className={styles.newsletter}>
          <Skeleton className={styles.newsletterTitle} />
          <Skeleton className={styles.newsletterText} />
          <div className={styles.newsletterForm}>
            <Skeleton className={styles.newsletterInput} />
            <Skeleton className={styles.newsletterButton} />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <Skeleton className={styles.footerLogo} />
        <Skeleton className={styles.footerText} />
      </footer>
    </div>
  );
}
