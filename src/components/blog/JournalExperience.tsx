"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  BookOpen,
  Check,
  EyeOff,
  LayoutTemplate,
  Mail,
  Newspaper,
  Search,
  Settings2,
  X,
} from "lucide-react";
import type {
  ArticleSummary,
  BlogCategory,
} from "@/features/blog/domain/types";
import BlogNewsletterForm from "@/components/blog/BlogNewsletterForm";
import styles from "./journal-experience.module.css";
type JournalArticle = ArticleSummary & {
  viewsCount?: number;
};
type AdMode = "preview" | "adfree";
type AdSlotKey =
  | "leaderboard"
  | "sidebarRect"
  | "nativeStrip"
  | "partnerCreative"
  | "inFeedCard"
  | "inArticleInline";
interface AdSettings {
  mode: AdMode;
  slots: Record<AdSlotKey, boolean>;
}
interface JournalExperienceProps {
  articles: JournalArticle[];
  categories: BlogCategory[];
  featuredArticle: JournalArticle | null;
  trendingArticles: JournalArticle[];
  latestArticles: JournalArticle[];
}
const AD_SLOTS: Array<{
  key: AdSlotKey;
  name: string;
  dimensions: string;
}> = [
  { key: "leaderboard", name: "Top leaderboard", dimensions: "970 × 90 / responsive" },
  { key: "sidebarRect", name: "Sidebar rectangle", dimensions: "300 × 250" },
  { key: "nativeStrip", name: "Native strip", dimensions: "Full width" },
  { key: "partnerCreative", name: "Partner Perspective creative", dimensions: "Full-width sponsor area" },
  { key: "inFeedCard", name: "In-feed placement", dimensions: "Feed card" },
  { key: "inArticleInline", name: "In-article placement", dimensions: "728 × 90 / responsive" },
];
const DEFAULT_AD_SETTINGS: AdSettings = {
  mode: "preview",
  slots: {
    leaderboard: true,
    sidebarRect: true,
    nativeStrip: true,
    partnerCreative: true,
    inFeedCard: true,
    inArticleInline: true,
  },
};
const STORAGE_KEYS = {
  bookmarks: "hackersharbor-journal-bookmarks",
  adSettings: "hackersharbor-journal-ad-settings",
};
function formatDate(value: string | null | undefined) {
  if (!value) return "Recently published";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Recently published";
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}
function formatShortDate(value: string | null | undefined) {
  if (!value) return "LATEST";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "LATEST";
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
  }).format(date).toUpperCase();
}
function getReadingTime(article: JournalArticle) {
  return `${Math.max(1, Number(article.readingTime ?? 1))} MIN READ`;
}
function getPrimaryCategory(article: JournalArticle) {
  return article.categories?.[0]?.name ?? "Engineering";
}
function getArticleUrl(article: JournalArticle) {
  return `/blog/${encodeURIComponent(article.slug)}`;
}
function getSearchText(article: JournalArticle) {
  return [
    article.title,
    article.excerpt,
    article.author?.name,
    ...(article.categories ?? []).map((category) => category.name),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}
function AdSpace({
  slot,
  settings,
  className,
}: {
  slot: AdSlotKey;
  settings: AdSettings;
  className?: string;
}) {
  if (settings.mode === "adfree" || !settings.slots[slot]) return null;
  // Reserved placement only. Keep this empty until a real provider is connected.
  return (
    <div
      className={[styles.adSpace, className ?? ""].filter(Boolean).join(" ")}
      aria-hidden="true"
    />
  );
}
function BookmarkButton({
  saved,
  onClick,
  label,
}: {
  saved: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      className={`${styles.bookmarkButton} ${saved ? styles.bookmarkActive : ""}`}
      onClick={onClick}
      aria-label={saved ? `Remove ${label} from saved stories` : `Save ${label}`}
      title={saved ? "Remove from saved stories" : "Save story"}
    >
      <Bookmark size={17} strokeWidth={1.8} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}
function ArticleMeta({ article }: { article: JournalArticle }) {
  return (
    <div className={styles.articleMeta}>
      <span className={styles.articleAuthor}>{article.author?.name || "HackersHarbor"}</span>
      <span className={styles.articleDate}>{formatDate(article.publishedAt)}</span>
      <span className={styles.articleReadTime}>{getReadingTime(article)}</span>
    </div>
  );
}
function Masthead({
  categories,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  savedCount,
  onOpenSaved,
  onOpenAdManager,
  adSettings,
}: {
  categories: BlogCategory[];
  activeCategory: string;
  onSelectCategory: (category: string) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  savedCount: number;
  onOpenSaved: () => void;
  onOpenAdManager: () => void;
  adSettings: AdSettings;
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  // Keep the reference navigation visible even before category data is connected.
  // Slugs are also used by the existing category filter when matching data is available.
  const allCategories = [
    { id: "all", name: "All Dispatches", slug: "all" },
    { id: "ai-systems", name: "AI & Systems", slug: "ai-systems" },
    { id: "infrastructure", name: "Infrastructure", slug: "infrastructure" },
    { id: "hardware-silicon", name: "Hardware & Silicon", slug: "hardware-silicon" },
    { id: "developer-tools", name: "Developer Tools", slug: "developer-tools" },
    { id: "security-policy", name: "Security & Policy", slug: "security-policy" },
  ];
  return (
    <header className={styles.masthead}>
      <div className={styles.utilityBar}>
        <div className={styles.utilityInner}>
          <div className={styles.utilityLeft}>
            <span>THU, NOV 26, 2026</span>
            <span className={styles.utilityDivider}>|</span>
            <span className={styles.utilityEdition}>VOL. I • ISSUE 001</span>
          </div>
          <div className={styles.utilityRight}>
            <button type="button" className={styles.utilityAction} onClick={onOpenAdManager}>
              <Settings2 size={14} />
              <span>
                Ad spaces:{" "}
                <strong>{adSettings.mode === "adfree" ? "Hidden" : "Reserved"}</strong>
              </span>
            </button>
            <span className={styles.utilityDivider}>|</span>
            <button type="button" className={styles.utilityAction} onClick={onOpenSaved}>
              <Bookmark size={14} />
              <span>Saved ({savedCount})</span>
            </button>
          </div>
        </div>
      </div>
      <div className={styles.mastheadMain}>
        <div className={styles.mastheadInner}>
          <Link href="/blog" className={styles.brand} aria-label="HackersHarbor Journal home">
            <span className={styles.brandWordmark}>
              <span className={styles.brandMark} aria-hidden="true" />
              <span className={styles.brandName}>
                HACKERSHARBOR<span className={styles.brandJournal}> JOURNAL</span>
              </span>
            </span>
            <span className={styles.brandSubtitle}>ENGINEERING · DATA · SYSTEMS</span>
          </Link>
          <div className={styles.mastheadActions}>
            <button
              type="button"
              className={`${styles.searchToggle} ${searchOpen ? styles.searchToggleActive : ""}`}
              onClick={() => setSearchOpen((value) => !value)}
              aria-label="Toggle article search"
              aria-expanded={searchOpen}
            >
              {searchOpen ? <X size={17} /> : <Search size={17} />}
            </button>
            <a className={styles.briefingButton} href="#journal-newsletter">
              Briefing <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
        {searchOpen && (
          <div className={styles.searchPanel}>
            <div className={styles.searchInputWrap}>
              <Search size={17} />
              <input
                autoFocus
                value={searchQuery}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Search articles, topics and categories..."
                aria-label="Search journal articles"
              />
              {searchQuery && (
                <button type="button" onClick={() => onSearchChange("")}>Clear</button>
              )}
            </div>
          </div>
        )}
      </div>
      <nav className={styles.categoryNavigation} aria-label="Journal sections">
        <div className={styles.categoryNavigationInner}>
          <div className={styles.categoryList}>
            {allCategories.map((category) => {
              const slug = category.slug || "all";
              const active = activeCategory === slug;
              return category.slug === "ai-systems" ? (
                <Link
                  href="/blog/ai-systems"
                  key={category.id}
                  className={`${styles.categoryButton} ${active ? styles.categoryButtonActive : ""}`}
                >
                  {category.name}
                </Link>
              ) : (
                <button
                  type="button"
                  key={category.id}
                  className={`${styles.categoryButton} ${active ? styles.categoryButtonActive : ""}`}
                  onClick={() => onSelectCategory(slug)}
                >
                  {category.name}
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </header>
  );
}
function FeaturedSection({
  article,
  bookmarks,
  onToggleBookmark,
  adSettings,
}: {
  article: JournalArticle;
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
  adSettings: AdSettings;
}) {
  return (
    <section className={styles.featuredSection}>
      <article className={styles.coverStory}>
        <div className={styles.coverStoryTopline}>
          <div className={styles.coverStoryKicker}>
            <span>EDITOR\&apos;S COVER STORY</span>
            <span className={styles.metaDot}>•</span>
            <span>{getReadingTime(article)}</span>
          </div>
          <BookmarkButton
            saved={bookmarks.includes(article.id)}
            onClick={() => onToggleBookmark(article.id)}
            label={article.title}
          />
        </div>
        <Link href={getArticleUrl(article)} className={styles.coverStoryTitle}>
          {article.title}
        </Link>
        <p className={styles.coverStoryExcerpt}>{article.excerpt}</p>
        <div className={styles.coverStoryByline}>
          <div className={styles.authorAvatar}>
            {(article.author?.name || "HH").slice(0, 2).toUpperCase()}
          </div>
          <div className={styles.authorDetails}>
            <strong>{article.author?.name || "HackersHarbor"}</strong>
            <span>{formatDate(article.publishedAt)}</span>
          </div>
          <Link href={getArticleUrl(article)} className={styles.readDispatchLink}>
            Read Full Dispatch <ArrowRight size={15} />
          </Link>
        </div>
        <Link
          href={getArticleUrl(article)}
          className={styles.coverImageLink}
          aria-label={`Read ${article.title}`}
        >
          {article.coverImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={article.coverImage} alt={article.title} className={styles.coverImage} />
          ) : (
            <div className={styles.coverImageFallback}>
              <Newspaper size={54} strokeWidth={1.1} />
              <span>HACKERSHARBOR JOURNAL</span>
            </div>
          )}
          <div className={styles.coverImageCaption}>
            <span>{getPrimaryCategory(article)}</span>
            <span>Explore the analysis <ArrowUpRight size={13} /></span>
          </div>
        </Link>
      </article>

      <aside className={styles.featuredAdRail} aria-label="Advertisement placements">
        {[1, 2, 3].map((placement) => (
          <AdSpace
            key={placement}
            slot="sidebarRect"
            settings={adSettings}
            className={styles.featuredRailAd}
          />
        ))}
      </aside>
    </section>
  );
}
function formatWireTime(value: string | null | undefined) {
  if (!value) return "--:-- IST";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "--:-- IST";
  return `${new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date)} IST`;
}

function WireBriefs({
  articles,
}: {
  articles: JournalArticle[];
}) {
  const [expandedWireId, setExpandedWireId] = useState<string | null>(
    articles[0]?.id ?? null
  );

  return (
    <section className={styles.wireSection} aria-labelledby="wire-heading">
      <div className={styles.wireHeading}>
        <div>
          <span className={styles.wireLiveIndicator} />
          <h2 id="wire-heading">THE WIRE // LIVE BRIEFS</h2>
        </div>
        <span className={styles.wireTimezone}>UTC+5:30</span>
      </div>
      {articles.length ? (
        <div className={styles.wireList}>
          {articles.map((item) => {
            const expanded = expandedWireId === item.id;
            return (
              <article className={styles.wireItem} key={item.id}>
                <button
                  type="button"
                  className={styles.wireItemButton}
                  onClick={() => setExpandedWireId(expanded ? null : item.id)}
                  aria-expanded={expanded}
                >
                  <span className={styles.wireMeta}>
                    <span>{formatWireTime(item.publishedAt)}</span>
                    <span>•</span>
                    <span>{getPrimaryCategory(item)}</span>
                  </span>
                  <span className={styles.wireHeadline}>{item.title}</span>
                  <span className={styles.wireExpand}>{expanded ? "−" : "+"}</span>
                </button>
                {expanded && (
                  <div className={styles.wireExpanded}>
                    <p>{item.excerpt}</p>
                    <Link href={getArticleUrl(item)}>
                      Related Deep Dive <ArrowUpRight size={12} />
                    </Link>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        <p className={styles.wireEmpty}>New editorial dispatches will appear here.</p>
      )}
    </section>
  );
}


function PartnerPerspectiveCard() {
  return (
    <section className={styles.partnerPerspective} aria-label="Partner perspective sponsorship">
      <div className={styles.partnerPerspectiveTop}>
        <div className={styles.partnerPerspectiveIdentity}>
          <span className={styles.partnerPerspectiveBadge}>PARTNER PERSPECTIVE</span>
          <span className={styles.partnerPerspectiveMeta}>
            Sponsored Technical Briefing <span aria-hidden="true">·</span> PartnerFlow DB
          </span>
        </div>
        <span className={styles.partnerPerspectiveDisclosure}>PAID COLLABORATOR CONTENT</span>
      </div>
      <div
        className={styles.partnerSponsorCreative}
        aria-label="Reserved space for partner-sponsored creative"
      >
        <span>SPONSOR CREATIVE SPACE</span>
        <span>RESERVED FOR PAID COLLABORATOR CONTENT</span>
      </div>
    </section>
  );
}

function ArticleCard({
  article,
  saved,
  onToggleBookmark,
}: {
  article: JournalArticle;
  saved: boolean;
  onToggleBookmark: () => void;
}) {
  return (
    <article className={styles.feedArticle}>
      <div className={styles.feedArticleTop}>
        <span className={styles.articleCategory}>{getPrimaryCategory(article)}</span>
        <BookmarkButton saved={saved} onClick={onToggleBookmark} label={article.title} />
      </div>
      <Link href={getArticleUrl(article)} className={styles.feedArticleTitle}>
        {article.title}
      </Link>
      <p className={styles.feedArticleExcerpt}>{article.excerpt}</p>
      <ArticleMeta article={article} />
      <Link href={getArticleUrl(article)} className={styles.feedReadMore}>
        Read dispatch <ArrowRight size={14} />
      </Link>
    </article>
  );
}
function ArticleFeed({
  articles,
  activeCategory,
  searchQuery,
  bookmarks,
  onToggleBookmark,
  onReset,
  adSettings,
}: {
  articles: JournalArticle[];
  activeCategory: string;
  searchQuery: string;
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
  onReset: () => void;
  adSettings: AdSettings;
}) {
  const heading = searchQuery
    ? `Search matches for “${searchQuery}”`
    : activeCategory === "all"
      ? "Latest Engineering & Systems Reporting"
      : "Section Archive";
  return (
    <section className={styles.articleFeed} id="journal-feed">
      <div className={styles.feedHeading}>
        <div>
          <span className={styles.sectionEyebrow}>EDITORIAL DISPATCHES</span>
          <h2>{heading}</h2>
        </div>
        <div className={styles.feedCount}>
          Showing <strong>{articles.length}</strong> dispatches
        </div>
      </div>
      {articles.length === 0 ? (
        <div className={styles.emptyFeed}>
          <BookOpen size={34} />
          <h3>No matching dispatches found</h3>
          <p>Try another search or return to all journal articles.</p>
          <button type="button" onClick={onReset}>Reset Filters</button>
        </div>
      ) : (
        <div className={styles.articleGrid}>
          {articles.map((article, index) => (
            <React.Fragment key={article.id}>
              <ArticleCard
                article={article}
                saved={bookmarks.includes(article.id)}
                onToggleBookmark={() => onToggleBookmark(article.id)}
              />
              {index === 1 && (
                <AdSpace slot="inFeedCard" settings={adSettings} className={styles.feedAd} />
              )}
            </React.Fragment>
          ))}
        </div>
      )}
    </section>
  );
}
function SavedDrawer({
  isOpen,
  onClose,
  articles,
  bookmarks,
  onRemove,
}: {
  isOpen: boolean;
  onClose: () => void;
  articles: JournalArticle[];
  bookmarks: string[];
  onRemove: (id: string) => void;
}) {
  if (!isOpen) return null;
  const savedArticles = articles.filter((article) => bookmarks.includes(article.id));
  return (
    <div
      className={styles.drawerOverlay}
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <aside
        className={styles.savedDrawer}
        role="dialog"
        aria-modal="true"
        aria-labelledby="saved-drawer-title"
      >
        <div className={styles.drawerHeader}>
          <div>
            <span className={styles.sectionEyebrow}>READING QUEUE</span>
            <h2 id="saved-drawer-title">Saved Reading List</h2>
          </div>
          <button type="button" onClick={onClose} className={styles.drawerClose} aria-label="Close saved reading list">
            <X size={21} />
          </button>
        </div>
        {savedArticles.length === 0 ? (
          <div className={styles.emptySaved}>
            <Bookmark size={34} />
            <p>No saved articles yet. Use the bookmark icon on any story to add it to your reading list.</p>
          </div>
        ) : (
          <div className={styles.savedList}>
            {savedArticles.map((article) => (
              <article key={article.id} className={styles.savedItem}>
                <div>
                  <span className={styles.articleCategory}>{getPrimaryCategory(article)}</span>
                  <Link href={getArticleUrl(article)} onClick={onClose} className={styles.savedItemTitle}>
                    {article.title}
                  </Link>
                  <span className={styles.savedItemMeta}>
                    HACKERSHARBOR · {getReadingTime(article)}
                  </span>
                </div>
                <button type="button" onClick={() => onRemove(article.id)} className={styles.removeSaved}>
                  Remove
                </button>
              </article>
            ))}
          </div>
        )}
        <div className={styles.drawerFooter}>Your saved stories are stored in this browser.</div>
      </aside>
    </div>
  );
}
function AdSlotManager({
  isOpen,
  onToggle,
  settings,
  onChange,
}: {
  isOpen: boolean;
  onToggle: () => void;
  settings: AdSettings;
  onChange: (next: AdSettings) => void;
}) {
  const activeCount = settings.mode === "adfree"
    ? 0
    : Object.values(settings.slots).filter(Boolean).length;
  const toggleSlot = (key: AdSlotKey) => {
    onChange({
      ...settings,
      mode: "preview",
      slots: { ...settings.slots, [key]: !settings.slots[key] },
    });
  };
  const enableAll = () => {
    onChange({
      mode: "preview",
      slots: {
        leaderboard: true,
        sidebarRect: true,
        nativeStrip: true,
        partnerCreative: true,
        inFeedCard: true,
        inArticleInline: true,
      },
    });
  };
  return (
    <div className={styles.adManager}>
      {isOpen && (
        <section className={styles.adManagerPanel} aria-label="Ad placement manager">
          <div className={styles.adManagerHeader}>
            <div><Settings2 size={17} /><strong>AD SPACE MANAGER</strong></div>
            <button type="button" onClick={onToggle} aria-label="Close ad manager"><X size={17} /></button>
          </div>
          <div className={styles.adManagerTelemetry}>
            <span>Reserved spaces: <strong>{activeCount} / 5</strong></span>
            <span>Mode: <strong>{settings.mode}</strong></span>
          </div>
          <div className={styles.adModeSection}>
            <span className={styles.adManagerLabel}>DISPLAY MODE</span>
            <div className={styles.adModeButtons}>
              <button
                type="button"
                className={settings.mode === "preview" ? styles.adModeActive : ""}
                onClick={() => onChange({ ...settings, mode: "preview" })}
              >
                <LayoutTemplate size={14} /> Reserved
              </button>
              <button
                type="button"
                className={settings.mode === "adfree" ? styles.adModeActive : ""}
                onClick={() => onChange({ ...settings, mode: "adfree" })}
              >
                <EyeOff size={14} /> Hide spaces
              </button>
            </div>
            <p className={styles.adManagerNote}>
              Ad spaces remain empty. No advertising creative or provider is currently connected.
            </p>
          </div>
          <div className={styles.adSlotList}>
            <div className={styles.adSlotListHeading}>
              <span className={styles.adManagerLabel}>RESERVED PLACEMENTS</span>
              <button type="button" onClick={enableAll}>Enable All</button>
            </div>
            {AD_SLOTS.map((slot) => (
              <label key={slot.key} className={styles.adSlotOption}>
                <span><strong>{slot.name}</strong><small>{slot.dimensions}</small></span>
                <input
                  type="checkbox"
                  checked={settings.mode !== "adfree" && settings.slots[slot.key]}
                  onChange={() => toggleSlot(slot.key)}
                />
              </label>
            ))}
          </div>
        </section>
      )}
      <button
        type="button"
        className={styles.adManagerToggle}
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <Settings2 size={15} />
        <span>Ad Spaces</span>
        <span className={styles.adManagerCount}>{settings.mode === "adfree" ? "OFF" : `${activeCount}/5`}</span>
      </button>
    </div>
  );
}
function JournalFooter({
  onSelectCategory,
}: {
  onSelectCategory: (slug: string) => void;
}) {
  const editorialSections = [
    { name: "AI & Systems", slug: "ai-systems" },
    { name: "Infrastructure", slug: "infrastructure" },
    { name: "Hardware & Silicon", slug: "hardware-silicon" },
    { name: "Developer Tools", slug: "developer-tools" },
    { name: "Security & Policy", slug: "security-policy" },
  ];

  return (
    <footer className={styles.journalFooter}>
      <div className={styles.footerInner}>
        <div className={styles.footerMain}>
          <div className={styles.footerBrandColumn}>
            <Link href="/blog" className={styles.footerBrand}>
              <span className={styles.brandMark} />
              HACKERSHARBOR JOURNAL
            </Link>
            <p>
              Independent reporting on engineering, artificial intelligence,
              data systems, programming, software architecture, and the
              technologies shaping our world.
            </p>
          </div>

          <div className={styles.footerCategoryColumn}>
            <h3>EDITORIAL SECTIONS</h3>
            <ul>
              {editorialSections.map((section) => (
                <li key={section.slug}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(section.slug)}
                  >
                    {section.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.footerAboutColumn}>
            <h3>NEWSROOM DESK</h3>
            <p>
              Where engineering meets insight. Exploring the people, systems,
              and ideas moving technology forward.
            </p>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <span>
            © {new Date().getFullYear()} HackersHarbor. All rights reserved.
          </span>
          <span>ENGINEERING · DATA · AI · SYSTEMS</span>
        </div>
      </div>
    </footer>
  );
}

export default function JournalExperience({
  articles,
  categories,
  featuredArticle,
  trendingArticles,
  latestArticles,
}: JournalExperienceProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);
  const [adManagerOpen, setAdManagerOpen] = useState(false);
  const [adSettings, setAdSettings] = useState<AdSettings>(DEFAULT_AD_SETTINGS);
  const [hydrated, setHydrated] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  useEffect(() => {
    try {
      const storedBookmarks = window.localStorage.getItem(STORAGE_KEYS.bookmarks);
      const storedAdSettings = window.localStorage.getItem(STORAGE_KEYS.adSettings);
      if (storedBookmarks) {
        const parsed: unknown = JSON.parse(storedBookmarks);
        if (Array.isArray(parsed)) {
          setBookmarks(parsed.filter((value): value is string => typeof value === "string"));
        }
      }
      if (storedAdSettings) {
        const parsed = JSON.parse(storedAdSettings) as Partial<AdSettings>;
        if (
          parsed &&
          (parsed.mode === "preview" || parsed.mode === "adfree") &&
          parsed.slots
        ) {
          setAdSettings({
            mode: parsed.mode,
            slots: { ...DEFAULT_AD_SETTINGS.slots, ...parsed.slots },
          });
        }
      }
    } catch {
      // Keep safe defaults if browser storage contains invalid data.
    } finally {
      setHydrated(true);
    }
  }, []);
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarks));
    } catch {
      // The journal remains usable when local storage is unavailable.
    }
  }, [bookmarks, hydrated]);
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.adSettings, JSON.stringify(adSettings));
    } catch {
      // Ad preferences are optional.
    }
  }, [adSettings, hydrated]);
  useEffect(() => {
    if (!toastMessage) return;
    const timeout = window.setTimeout(() => setToastMessage(""), 2800);
    return () => window.clearTimeout(timeout);
  }, [toastMessage]);
  const allArticles = useMemo(() => {
    const unique = new Map<string, JournalArticle>();
    [...articles, ...(featuredArticle ? [featuredArticle] : []), ...trendingArticles, ...latestArticles]
      .forEach((article) => unique.set(article.id, article));
    return [...unique.values()];
  }, [articles, featuredArticle, trendingArticles, latestArticles]);
  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return allArticles.filter((article) => {
      const categoryMatch =
        activeCategory === "all" ||
        article.categories?.some((category) => category.slug === activeCategory);
      const queryMatch = !query || getSearchText(article).includes(query);
      return categoryMatch && queryMatch;
    });
  }, [allArticles, activeCategory, searchQuery]);
  const visibleFeatured = featuredArticle &&
    (activeCategory === "all" || featuredArticle.categories?.some((category) => category.slug === activeCategory)) &&
    (!searchQuery.trim() || getSearchText(featuredArticle).includes(searchQuery.trim().toLowerCase()))
    ? featuredArticle
    : null;
  const feedArticles = filteredArticles.filter((article) => article.id !== visibleFeatured?.id);
  const wireArticles = trendingArticles.length
    ? trendingArticles.slice(0, 5)
    : latestArticles.slice(0, 5);
  const toggleBookmark = (id: string) => {
    setBookmarks((current) => {
      const exists = current.includes(id);
      setToastMessage(exists ? "Removed from saved stories" : "Saved to reading list");
      return exists ? current.filter((item) => item !== id) : [...current, id];
    });
  };
  const resetFilters = () => {
    setActiveCategory("all");
    setSearchQuery("");
  };
  const selectCategory = (slug: string) => {
    setActiveCategory(slug || "all");
    document.getElementById("journal-feed")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <div className={styles.journalPage}>
      {toastMessage && (
        <div className={styles.toast} role="status">
          <Check size={15} />
          <span>{toastMessage}</span>
        </div>
      )}
      <AdSpace slot="leaderboard" settings={adSettings} className={styles.topLeaderboard} />
      <Masthead
        categories={categories}
        activeCategory={activeCategory}
        onSelectCategory={selectCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        savedCount={bookmarks.length}
        onOpenSaved={() => setSavedDrawerOpen(true)}
        onOpenAdManager={() => setAdManagerOpen((value) => !value)}
        adSettings={adSettings}
      />
      <main className={styles.mainContent}>
        {visibleFeatured && activeCategory === "all" && !searchQuery.trim() && (
          <FeaturedSection
            article={visibleFeatured}
            bookmarks={bookmarks}
            onToggleBookmark={toggleBookmark}
            adSettings={adSettings}
          />
        )}
        {activeCategory === "all" && !searchQuery.trim() && (
          <>
            <WireBriefs articles={wireArticles} />
            <AdSpace slot="nativeStrip" settings={adSettings} className={styles.nativePlacement} />
            <PartnerPerspectiveCard />
          </>
        )}
        <ArticleFeed
          articles={feedArticles}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          bookmarks={bookmarks}
          onToggleBookmark={toggleBookmark}
          onReset={resetFilters}
          adSettings={adSettings}
        />
        <section className={styles.newsletterSection} id="journal-newsletter">
          <div className={styles.newsletterCopy}>
            <span className={styles.sectionEyebrow}><Mail size={14} /> THE HACKERSHARBOR MORNING BRIEFING</span>
            <h2>Systems engineering signal without the hype cycle.</h2>
            <p>A focused briefing on software, data, AI systems, and the infrastructure shaping what comes next.</p>
          </div>
          <div className={styles.newsletterFormColumn}>
            <BlogNewsletterForm />
          </div>
        </section>
      </main>
      <JournalFooter onSelectCategory={selectCategory} />
      <SavedDrawer
        isOpen={savedDrawerOpen}
        onClose={() => setSavedDrawerOpen(false)}
        articles={allArticles}
        bookmarks={bookmarks}
        onRemove={toggleBookmark}
      />
      <AdSlotManager
        isOpen={adManagerOpen}
        onToggle={() => setAdManagerOpen((value) => !value)}
        settings={adSettings}
        onChange={setAdSettings}
      />
    </div>
  );
}
