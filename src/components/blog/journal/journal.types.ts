
import type {
    ArticleSummary,
    BlogCategory,
  } from "@/features/blog/domain/types";
  
  /**
   * Shared article model used by the Journal components.
   * The contributor displayed in the Journal is HackersHarbor.
   */
  export type JournalArticle = ArticleSummary & {
    viewsCount?: number;
  };
  
  export type AdMode = "preview" | "adfree";
  
  export type AdSlotKey =
    | "leaderboard"
    | "sidebarRect"
    | "nativeStrip"
    | "inFeedCard"
    | "inArticleInline";
  
  export interface AdSettings {
    mode: AdMode;
    slots: Record<AdSlotKey, boolean>;
  }
  
  export interface JournalExperienceProps {
    articles: JournalArticle[];
    categories: BlogCategory[];
    featuredArticle: JournalArticle | null;
    trendingArticles: JournalArticle[];
    latestArticles: JournalArticle[];
  }
  
  export interface AdSlotDefinition {
    key: AdSlotKey;
    name: string;
    dimensions: string;
  }
  
  /**
   * Reserved placements only.
   * No advertisements, sponsors, or creative content are rendered.
   */
  export const AD_SLOTS: AdSlotDefinition[] = [
    {
      key: "leaderboard",
      name: "Top leaderboard",
      dimensions: "970 × 90 / responsive",
    },
    {
      key: "sidebarRect",
      name: "Sidebar rectangle",
      dimensions: "300 × 250",
    },
    {
      key: "nativeStrip",
      name: "Native strip",
      dimensions: "Full width",
    },
    {
      key: "inFeedCard",
      name: "In-feed placement",
      dimensions: "Feed card",
    },
    {
      key: "inArticleInline",
      name: "In-article placement",
      dimensions: "728 × 90 / responsive",
    },
  ];
  
  export const DEFAULT_AD_SETTINGS: AdSettings = {
    mode: "preview",
    slots: {
      leaderboard: true,
      sidebarRect: true,
      nativeStrip: true,
      inFeedCard: true,
      inArticleInline: true,
    },
  };
  
  export const JOURNAL_STORAGE_KEYS = {
    bookmarks: "hackersharbor-journal-bookmarks",
    adSettings: "hackersharbor-journal-ad-settings",
  } as const;
  
  /**
   * Formats a publication date using the Journal's Indian locale.
   */
  export function formatDate(value: string | null | undefined): string {
    if (!value) {
      return "Recently published";
    }
  
    const date = new Date(value);
  
    if (Number.isNaN(date.getTime())) {
      return "Recently published";
    }
  
    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(date);
  }
  
  /**
   * Returns a consistently formatted reading-time label.
   */
  export function getReadingTime(article: JournalArticle): string {
    const value = Number(article.readingTime ?? 1);
    const minutes = Number.isFinite(value) ? Math.max(1, value) : 1;
  
    return `${minutes} MIN READ`;
  }
  
  /**
   * Returns the first assigned category, with a safe fallback.
   */
  export function getPrimaryCategory(article: JournalArticle): string {
    return article.categories?.[0]?.name ?? "Engineering";
  }
  
  /**
   * Builds the existing public article route.
   */
  export function getArticleUrl(article: JournalArticle): string {
    return `/blog/${encodeURIComponent(article.slug)}`;
  }
  
  /**
   * Builds searchable text from the article's actual available metadata.
   */
  export function getArticleSearchText(article: JournalArticle): string {
    return [
      article.title,
      article.excerpt,
      "HackersHarbor",
      ...(article.categories ?? []).map((category) => category.name),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
  }
  