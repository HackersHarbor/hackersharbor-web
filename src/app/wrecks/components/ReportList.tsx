
"use client";

import { useState } from "react";

import {
  AlertCircle,
  ArrowDownUp,
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  FilePlus2,
  FileText,
  MessageSquare,
  RefreshCw,
  Search,
  ThumbsUp,
  UserRound,
  X,
} from "lucide-react";

import type {
  WrecksCategory,
  WrecksReportFilters,
  WrecksReportWithStats,
  WrecksSeverity,
  WrecksStatus,
} from "../types/wrecks.types";

import styles from "../styles/wrecks.module.css";

interface ReportListProps {
  reports: WrecksReportWithStats[];
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  filters: WrecksReportFilters;
  selectedReportId: string | null;
  onFilterChange: (filters: WrecksReportFilters) => void;
  onSelectReport: (report: WrecksReportWithStats) => void;
  onCreateReport: () => void;
  onRefresh: () => void | Promise<void>;
}

type SortOption = "newest" | "oldest" | "most-voted";

type FilterDropdownOption<T extends string> = {
  value: T;
  label: string;
};

interface FilterDropdownProps<T extends string> {
  label: string;
  value: T;
  options: FilterDropdownOption<T>[];
  isOpen: boolean;
  onToggle: () => void;
  onChange: (value: T) => void;
  ariaLabel: string;
  className?: string;
}

const CATEGORIES: WrecksCategory[] = [
  "Bug",
  "UI / UX",
  "Performance",
  "Security",
  "Feature Request",
  "General",
];

const STATUSES: WrecksStatus[] = [
  "Open",
  "Investigating",
  "In Progress",
  "Resolved",
  "Closed",
];

const SEVERITIES: WrecksSeverity[] = [
  "Low",
  "Medium",
  "High",
  "Critical",
];

const SORT_OPTIONS: FilterDropdownOption<SortOption>[] = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "most-voted", label: "Most voted" },
];

function formatDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Unknown date";
  }

  return new Intl.DateTimeFormat(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function getStatusClass(status: WrecksStatus): string {
  switch (status) {
    case "Open":
      return styles.statusOpen;
    case "Investigating":
      return styles.statusInvestigating;
    case "In Progress":
      return styles.statusInProgress;
    case "Resolved":
      return styles.statusResolved;
    case "Closed":
      return styles.statusClosed;
    default:
      return "";
  }
}

function getSeverityClass(severity: WrecksSeverity): string {
  switch (severity) {
    case "Low":
      return styles.severityLow;
    case "Medium":
      return styles.severityMedium;
    case "High":
      return styles.severityHigh;
    case "Critical":
      return styles.severityCritical;
    default:
      return "";
  }
}

function FilterDropdown<T extends string>({
  label,
  value,
  options,
  isOpen,
  onToggle,
  onChange,
  ariaLabel,
  className,
}: FilterDropdownProps<T>) {
  const selectedOption = options.find(
    (option) => option.value === value
  );

  return (
    <div
      className={[
        styles.customFilter,
        className ?? "",
        isOpen ? styles.customFilterOpen : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <button
        type="button"
        className={styles.customFilterTrigger}
        onClick={onToggle}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className={styles.customFilterLabel}>
          {selectedOption?.label ?? label}
        </span>

        <ChevronDown
          size={14}
          className={[
            styles.customFilterChevron,
            isOpen ? styles.customFilterChevronOpen : "",
          ]
            .filter(Boolean)
            .join(" ")}
        />
      </button>

      {isOpen && (
        <div
          className={styles.customFilterMenu}
          role="listbox"
          aria-label={ariaLabel}
        >
          {options.map((option) => {
            const selected = option.value === value;

            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={selected}
                className={[
                  styles.customFilterOption,
                  selected ? styles.customFilterOptionActive : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => onChange(option.value)}
              >
                <span>{option.label}</span>

                {selected && (
                  <Check
                    size={14}
                    className={styles.customFilterCheck}
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function ReportList({
  reports,
  loading,
  refreshing,
  error,
  filters,
  selectedReportId,
  onFilterChange,
  onSelectReport,
  onCreateReport,
  onRefresh,
}: ReportListProps) {
  const [openFilter, setOpenFilter] = useState<
    "status" | "category" | "severity" | "sort" | null
  >(null);

  const hasActiveFilters =
    (filters.status ?? "All") !== "All" ||
    (filters.category ?? "All") !== "All" ||
    (filters.severity ?? "All") !== "All" ||
    Boolean(filters.search?.trim());

  const toggleFilter = (
    filter: "status" | "category" | "severity" | "sort"
  ) => {
    setOpenFilter((current) =>
      current === filter ? null : filter
    );
  };

  const clearFilters = () => {
    setOpenFilter(null);

    onFilterChange({
      status: "All",
      category: "All",
      severity: "All",
      search: "",
      sortBy: filters.sortBy ?? "newest",
    });
  };

  const updateStatus = (value: WrecksStatus | "All") => {
    setOpenFilter(null);
    onFilterChange({ status: value });
  };

  const updateCategory = (value: WrecksCategory | "All") => {
    setOpenFilter(null);
    onFilterChange({ category: value });
  };

  const updateSeverity = (value: WrecksSeverity | "All") => {
    setOpenFilter(null);
    onFilterChange({ severity: value });
  };

  const updateSort = (value: SortOption) => {
    setOpenFilter(null);
    onFilterChange({ sortBy: value });
  };

  return (
    <section className={styles.reportExplorer}>
      <div className={styles.reportExplorerHeader}>
        <div className={styles.reportExplorerHeading}>
          <div className={styles.reportExplorerTitleRow}>
            <h2>Reports</h2>

            <span className={styles.reportCount}>
              {loading ? "…" : reports.length}
            </span>
          </div>

          <p>
            Browse, search, and track community submissions.
          </p>
        </div>

        <div className={styles.reportExplorerActions}>
          <button
            type="button"
            className={styles.iconButton}
            onClick={() => void onRefresh()}
            disabled={refreshing || loading}
            title="Refresh reports"
            aria-label="Refresh reports"
          >
            <RefreshCw
              size={15}
              className={refreshing ? styles.spinning : undefined}
            />
          </button>

          <button
            type="button"
            className={styles.createReportButton}
            onClick={onCreateReport}
          >
            <FilePlus2 size={15} />
            <span>New report</span>
          </button>
        </div>
      </div>

      <div className={styles.reportToolbar}>
        <label className={styles.reportSearch}>
          <Search size={16} />

          <input
            type="search"
            value={filters.search ?? ""}
            onChange={(event) =>
              onFilterChange({ search: event.target.value })
            }
            placeholder="Search reports..."
            aria-label="Search reports"
          />

          {filters.search && (
            <button
              type="button"
              className={styles.searchClear}
              onClick={() => onFilterChange({ search: "" })}
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </label>

        <div className={styles.reportFilters}>
          <FilterDropdown<WrecksStatus | "All">
            label="All statuses"
            value={filters.status ?? "All"}
            options={[
              { value: "All", label: "All statuses" },
              ...STATUSES.map((status) => ({
                value: status,
                label: status,
              })),
            ]}
            isOpen={openFilter === "status"}
            onToggle={() => toggleFilter("status")}
            onChange={updateStatus}
            ariaLabel="Filter by status"
          />

          <FilterDropdown<WrecksCategory | "All">
            label="All categories"
            value={filters.category ?? "All"}
            options={[
              { value: "All", label: "All categories" },
              ...CATEGORIES.map((category) => ({
                value: category,
                label: category,
              })),
            ]}
            isOpen={openFilter === "category"}
            onToggle={() => toggleFilter("category")}
            onChange={updateCategory}
            ariaLabel="Filter by category"
          />

          <FilterDropdown<WrecksSeverity | "All">
            label="All severities"
            value={filters.severity ?? "All"}
            options={[
              { value: "All", label: "All severities" },
              ...SEVERITIES.map((severity) => ({
                value: severity,
                label: severity,
              })),
            ]}
            isOpen={openFilter === "severity"}
            onToggle={() => toggleFilter("severity")}
            onChange={updateSeverity}
            ariaLabel="Filter by severity"
          />

          <div className={styles.sortControl}>
            <ArrowDownUp size={14} />

            <FilterDropdown<SortOption>
              label="Newest"
              value={filters.sortBy ?? "newest"}
              options={SORT_OPTIONS}
              isOpen={openFilter === "sort"}
              onToggle={() => toggleFilter("sort")}
              onChange={updateSort}
              ariaLabel="Sort reports"
              className={styles.sortFilterDropdown}
            />
          </div>
        </div>
      </div>

      {hasActiveFilters && (
        <div className={styles.activeFiltersRow}>
          <span>Filters applied</span>

          <button
            type="button"
            className={styles.clearFiltersButton}
            onClick={clearFilters}
          >
            Clear filters
            <X size={13} />
          </button>
        </div>
      )}

      {error && (
        <div className={styles.inlineError} role="alert">
          <AlertCircle size={16} />
          <span>{error}</span>

          <button
            type="button"
            className={styles.errorRetryButton}
            onClick={() => void onRefresh()}
          >
            Retry
          </button>
        </div>
      )}

      <div className={styles.reportList}>
        {loading ? (
          <div className={styles.reportListLoading}>
            <RefreshCw
              size={17}
              className={styles.spinning}
            />
            <span>Loading reports...</span>
          </div>
        ) : reports.length > 0 ? (
          reports.map((report) => {
            const isSelected = selectedReportId === report.id;

            return (
              <button
                type="button"
                key={report.id}
                className={[
                  styles.reportRow,
                  isSelected ? styles.reportRowSelected : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => onSelectReport(report)}
                aria-pressed={isSelected}
              >
                <span className={styles.reportRowIcon}>
                  <FileText size={17} strokeWidth={1.8} />
                </span>

                <span className={styles.reportRowContent}>
                  <span className={styles.reportRowTitleLine}>
                    <span className={styles.reportRowTitle}>
                      {report.title}
                    </span>

                    <span
                      className={[
                        styles.statusBadge,
                        getStatusClass(report.status),
                      ].join(" ")}
                    >
                      {report.status}
                    </span>
                  </span>

                  <span className={styles.reportRowDescription}>
                    {report.description.replace(/\s+/g, " ").trim()}
                  </span>

                  <span className={styles.reportRowMetadata}>
                    <span>{report.category}</span>

                    <span className={styles.metaDot}>·</span>

                    <span
                      className={[
                        styles.severityBadge,
                        getSeverityClass(report.severity),
                      ].join(" ")}
                    >
                      {report.severity}
                    </span>

                    <span className={styles.metaDot}>·</span>

                    <span className={styles.reportMetaItem}>
                      <CalendarDays size={12} />
                      {formatDate(report.created_at)}
                    </span>

                    <span className={styles.metaDot}>·</span>

                    <span className={styles.reportMetaItem}>
                      <ThumbsUp size={12} />
                      {report.vote_count}
                    </span>

                    <span className={styles.metaDot}>·</span>

                    <span className={styles.reportMetaItem}>
                      <MessageSquare size={12} />
                      {report.comment_count}
                    </span>
                  </span>
                </span>

                <span className={styles.reportRowTrailing}>
                  <span
                    className={styles.reportAuthorInitials}
                    aria-label="Report author"
                    title="Report author"
                  >
                    <UserRound size={14} strokeWidth={1.8} />
                  </span>

                  <ArrowRight
                    size={15}
                    className={styles.reportRowArrow}
                  />
                </span>
              </button>
            );
          })
        ) : (
          <div className={styles.emptyState}>
            <div className={styles.emptyStateIcon}>
              <FileText size={21} />
            </div>

            <h4>
              {hasActiveFilters
                ? "No matching reports"
                : "No reports yet"}
            </h4>

            <p>
              {hasActiveFilters
                ? "Try changing your search or filters to find reports."
                : "Community reports will appear here once submitted."}
            </p>

            {hasActiveFilters ? (
              <button
                type="button"
                className={styles.emptyStateAction}
                onClick={clearFilters}
              >
                Clear filters
                <ArrowRight size={14} />
              </button>
            ) : (
              <button
                type="button"
                className={styles.emptyStateAction}
                onClick={onCreateReport}
              >
                Create a report
                <ArrowRight size={14} />
              </button>
            )}
          </div>
        )}
      </div>

      {!loading && reports.length > 0 && (
        <div className={styles.reportListFooter}>
          <span>
            Showing {reports.length}{" "}
            {reports.length === 1 ? "report" : "reports"}
          </span>
        </div>
      )}
    </section>
  );
}
