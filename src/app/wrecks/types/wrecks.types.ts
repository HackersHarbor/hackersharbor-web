
export type WrecksCategory =
  | "Bug"
  | "UI / UX"
  | "Performance"
  | "Security"
  | "Feature Request"
  | "General";

export type WrecksSeverity =
  | "Low"
  | "Medium"
  | "High"
  | "Critical";

export type WrecksStatus =
  | "Open"
  | "Investigating"
  | "In Progress"
  | "Resolved"
  | "Closed";

export interface WrecksReport {
  id: string;
  author_id: string;
  title: string;
  description: string;
  category: WrecksCategory;
  severity: WrecksSeverity;
  status: WrecksStatus;
  created_at: string;
  updated_at: string;
}

export interface WrecksComment {
  id: string;
  report_id: string;
  author_id: string;
  content: string;
  created_at: string;
}

export interface WrecksVote {
  id: string;
  report_id: string;
  user_id: string;
  created_at: string;
}

export interface WrecksReportWithStats extends WrecksReport {
  vote_count: number;
  comment_count: number;
  has_voted: boolean;
}

export interface CreateWrecksReportInput {
  title: string;
  description: string;
  category: WrecksCategory;
  severity: WrecksSeverity;
}

export interface CreateWrecksCommentInput {
  report_id: string;
  content: string;
}

export interface WrecksReportFilters {
  status?: WrecksStatus | "All";
  category?: WrecksCategory | "All";
  severity?: WrecksSeverity | "All";
  search?: string;
  sortBy?: "newest" | "oldest" | "most-voted";
}

export interface WrecksDashboardStats {
  totalReports: number;
  openReports: number;
  inProgressReports: number;
  resolvedReports: number;
}

/* =========================================================
   WRECKS CHANGELOG — RELEASE TYPES
   ========================================================= */

export type WrecksReleaseType =
  | "major"
  | "minor"
  | "patch"
  | "security";

export type WrecksReleaseStatus =
  | "draft"
  | "published";

/**
 * Complete release record stored in wrecks_releases.
 */
export interface WrecksRelease {
  id: string;
  version: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  release_type: WrecksReleaseType;
  status: WrecksReleaseStatus;
  release_date: string | null;
  published_at: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

/**
 * Relationship between a release and a Wrecks report.
 */
export interface WrecksReleaseReport {
  id: string;
  release_id: string;
  report_id: string;
  created_at: string;
}

/**
 * Release with its associated Wrecks reports.
 */
export interface WrecksReleaseWithReports extends WrecksRelease {
  reports: WrecksReport[];
}

/**
 * Input for creating a release.
 */
export interface CreateWrecksReleaseInput {
  version: string;
  slug: string;
  title: string;
  summary?: string;
  content?: string;
  release_type?: WrecksReleaseType;
  release_date?: string | null;
  report_ids?: string[];
}

/**
 * Input for updating an existing release.
 */
export interface UpdateWrecksReleaseInput {
  version?: string;
  slug?: string;
  title?: string;
  summary?: string;
  content?: string;
  release_type?: WrecksReleaseType;
  release_date?: string | null;
  report_ids?: string[];
}

/**
 * Filters for retrieving changelog releases.
 */
export interface WrecksReleaseFilters {
  status?: WrecksReleaseStatus | "All";
  release_type?: WrecksReleaseType | "All";
  search?: string;
}

/**
 * Data required to publish a release.
 */
export interface PublishWrecksReleaseInput {
  release_date: string;
}

/**
 * Release summary for changelog listings.
 */
export interface WrecksReleaseSummary {
  id: string;
  version: string;
  slug: string;
  title: string;
  summary: string;
  release_type: WrecksReleaseType;
  release_date: string | null;
  published_at: string | null;
  report_count: number;
}
