import type {
  WrecksCategory,
  WrecksSeverity,
  WrecksStatus,
} from "../types/wrecks.types";

export const WRECKS_CATEGORIES: WrecksCategory[] = [
  "Bug",
  "UI / UX",
  "Performance",
  "Security",
  "Feature Request",
  "General",
];

export const WRECKS_SEVERITIES: WrecksSeverity[] = [
  "Low",
  "Medium",
  "High",
  "Critical",
];

export const WRECKS_STATUSES: WrecksStatus[] = [
  "Open",
  "Investigating",
  "In Progress",
  "Resolved",
  "Closed",
];

export const WRECKS_SORT_OPTIONS = [
  { label: "Newest first", value: "newest" },
  { label: "Oldest first", value: "oldest" },
  { label: "Most voted", value: "most-voted" },
] as const;

export const WRECKS_NAVIGATION = [
  {
    id: "overview",
    label: "Overview",
    description: "Wrecks activity and statistics",
  },
  {
    id: "all-reports",
    label: "All reports",
    description: "Browse community reports",
  },
  {
    id: "my-reports",
    label: "My reports",
    description: "Reports submitted by you",
  },
] as const;

export const WRECKS_DEFAULT_FILTERS = {
  status: "All",
  category: "All",
  severity: "All",
  search: "",
  sortBy: "newest",
} as const;

export const WRECKS_LIMITS = {
  titleMinLength: 8,
  titleMaxLength: 140,
  descriptionMinLength: 20,
  descriptionMaxLength: 10000,
  commentMaxLength: 3000,
  reportsPerPage: 20,

  // Backward-compatible names used by existing components.
  titleMin: 8,
  titleMax: 140,
  descriptionMin: 20,
  descriptionMax: 10000,
  commentMax: 3000,
} as const;

export const WRECKS_STATUS_LABELS: Record<WrecksStatus, string> = {
  Open: "Open",
  Investigating: "Investigating",
  "In Progress": "In Progress",
  Resolved: "Resolved",
  Closed: "Closed",
};

export const WRECKS_SEVERITY_LABELS: Record<WrecksSeverity, string> = {
  Low: "Low",
  Medium: "Medium",
  High: "High",
  Critical: "Critical",
};

export const WRECKS_STATUS_COLORS: Record<WrecksStatus, string> = {
  Open: "neutral",
  Investigating: "warning",
  "In Progress": "info",
  Resolved: "success",
  Closed: "muted",
};

export const WRECKS_SEVERITY_COLORS: Record<WrecksSeverity, string> = {
  Low: "success",
  Medium: "warning",
  High: "danger",
  Critical: "critical",
};
