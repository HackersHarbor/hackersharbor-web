
import Link from "next/link";
import styles from "./blog-components.module.css";

const editorialSections = [
  { label: "AI & Systems", href: "/blog/ai-systems" },
  { label: "Infrastructure", href: "/blog?category=infrastructure" },
  { label: "Hardware & Silicon", href: "/blog?category=hardware-silicon" },
  { label: "Developer Tools", href: "/blog?category=developer-tools" },
  { label: "Security & Policy", href: "/blog?category=security-policy" },
];

export default function BlogFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerMain}>
        <div className={styles.footerIntro}>
          <Link href="/blog" className={styles.footerBrand}>
            HACKERS<span>HARBOR</span> JOURNAL
          </Link>

          <p>
            Independent engineering and technology insights for
            curious minds, developers, and people building what comes next.
          </p>
        </div>

        <div className={styles.footerLinks}>
          <div>
            <strong>EDITORIAL SECTIONS</strong>
            {editorialSections.map((section) => (
              <Link key={section.href} href={section.href}>
                {section.label}
              </Link>
            ))}
          </div>

          <div>
            <strong>QUICK LINKS</strong>
            <Link href="/blog">Discover</Link>
            <Link href="/blog/search">Search articles</Link>
            <Link href="/blog/studio">Blog Studio</Link>
          </div>
        </div>

        <div className={styles.footerContact}>
          <strong>CONTRIBUTE</strong>

          <p>
            Have an idea worth sharing? Visit Blog Studio
            and contribute to the HackersHarbor community.
          </p>

          <Link href="/blog/studio">
            Start contributing
          </Link>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <span>
          © {new Date().getFullYear()} HackersHarbor. All rights reserved.
        </span>

        <span>
          ENGINEERING · DATA · AI · SYSTEMS
        </span>
      </div>
    </footer>
  );
}
