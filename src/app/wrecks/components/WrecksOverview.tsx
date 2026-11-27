
"use client";

import {
  Activity,
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock3,
  FilePlus2,
  FileText,
  RefreshCw,
  TrendingUp,
} from "lucide-react";

import type {
  WrecksDashboardStats,
  WrecksReportWithStats,
} from "../types/wrecks.types";

import styles from "../styles/wrecks.module.css";

interface WrecksOverviewProps {
  stats: WrecksDashboardStats;
  loading: boolean;
  error: string | null;
  reports: WrecksReportWithStats[];
  onCreateReport: () => void;
  onSelectReport: (report: WrecksReportWithStats) => void;
  onViewAll: () => void;
}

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

function getStatusClass(status: string): string {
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

function getSeverityClass(severity: string): string {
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

interface StatCardProps {
  label: string;
  value: number;
  description: string;
  icon: typeof FileText;
  tone: "neutral" | "warning" | "progress" | "success";
}

function StatCard({
  label,
  value,
  description,
  icon: Icon,
  tone,
}: StatCardProps) {
  return (
    <article className={styles.statCard}>
      <div className={styles.statCardTop}>
        <span className={styles.statCardLabel}>{label}</span>

        <span
          className={[
            styles.statCardIcon,
            styles[
              `statCardIcon${tone.charAt(0).toUpperCase()}${tone.slice(1)}`
            ],
          ].join(" ")}
        >
          <Icon size={17} strokeWidth={1.8} />
        </span>
      </div>

      <div className={styles.statCardValue}>
        {value.toLocaleString()}
      </div>

      <div className={styles.statCardDescription}>
        {description}
      </div>
    </article>
  );
}

interface ActivityItemProps {
  label: string;
  value: number;
  tone: "open" | "progress" | "resolved";
}

function ActivityItem({ label, value, tone }: ActivityItemProps) {
  return (
    <div className={styles.overviewActivityItem}>
      <span
        className={[
          styles.overviewActivityDot,
          styles[`overviewActivityDot${tone.charAt(0).toUpperCase()}${tone.slice(1)}`],
        ].join(" ")}
        aria-hidden="true"
      />

      <span className={styles.overviewActivityLabel}>{label}</span>

      <strong className={styles.overviewActivityValue}>
        {value.toLocaleString()}
      </strong>
    </div>
  );
}

export function WrecksOverview({
  stats,
  loading,
  error,
  reports,
  onCreateReport,
  onSelectReport,
  onViewAll,
}: WrecksOverviewProps) {
  const recentReports = reports.slice(0, 5);

  return (
    <div className={styles.overview}>
      <section className={styles.overviewIntro}>
        <div className={styles.overviewIntroContent}>
          <div className={styles.overviewEyebrow}>
            <Activity size={14} />
            COMMUNITY ISSUE TRACKER
          </div>

          <h2>Stay on top of what needs attention.</h2>

          <p>
            Follow reported problems, track ongoing work, and help
            make HackersHarbor better for everyone.
          </p>

          <div
            className={styles.overviewActivity}
            aria-label="Current report activity"
          >
            <ActivityItem
              label="Open"
              value={stats.openReports}
              tone="open"
            />

            <span className={styles.overviewActivityDivider} />

            <ActivityItem
              label="In progress"
              value={stats.inProgressReports}
              tone="progress"
            />

            <span className={styles.overviewActivityDivider} />

            <ActivityItem
              label="Resolved"
              value={stats.resolvedReports}
              tone="resolved"
            />
          </div>
        </div>

        <button
          type="button"
          className={styles.overviewCreateButton}
          onClick={onCreateReport}
        >
          <FilePlus2 size={16} />
          Create a report
        </button>
      </section>

      <section
        className={styles.statsGrid}
        aria-label="Report statistics"
      >
        <StatCard
          label="Total reports"
          value={stats.totalReports}
          description="All submitted reports"
          icon={FileText}
          tone="neutral"
        />

        <StatCard
          label="Open"
          value={stats.openReports}
          description="Waiting for review"
          icon={AlertCircle}
          tone="warning"
        />

        <StatCard
          label="In progress"
          value={stats.inProgressReports}
          description="Currently being addressed"
          icon={Clock3}
          tone="progress"
        />

        <StatCard
          label="Resolved"
          value={stats.resolvedReports}
          description="Marked as resolved"
          icon={CheckCircle2}
          tone="success"
        />
      </section>

      {loading && (
        <div className={styles.overviewLoading}>
          <RefreshCw
            size={16}
            className={styles.spinning}
          />
          <span>Loading workspace statistics...</span>
        </div>
      )}

      {error && !loading && (
        <div className={styles.inlineError} role="alert">
          <AlertCircle size={16} />
          <span>{error}</span>
        </div>
      )}

      <section className={styles.recentReportsSection}>
        <div className={styles.sectionHeading}>
          <div>
            <div className={styles.recentReportsTitleRow}>
              <h3>Recent reports</h3>

              <span className={styles.recentReportsCount}>
                {reports.length.toLocaleString()}
              </span>
            </div>

            <p>
              The latest issues and suggestions submitted by the community.
            </p>
          </div>

          <button
            type="button"
            className={styles.textAction}
            onClick={onViewAll}
          >
            View all
            <ArrowRight size={15} />
          </button>
        </div>

        {recentReports.length > 0 ? (
          <div className={styles.recentReportsList}>
            {recentReports.map((report) => (
              <button
                type="button"
                key={report.id}
                className={styles.recentReportRow}
                onClick={() => onSelectReport(report)}
              >
                <span className={styles.recentReportIcon}>
                  <FileText size={16} />
                </span>

                <span className={styles.recentReportMain}>
                  <span className={styles.recentReportTitle}>
                    {report.title}
                  </span>

                  <span className={styles.recentReportMeta}>
                    {report.category}
                    <span className={styles.metaDot}>·</span>
                    {formatDate(report.created_at)}
                  </span>
                </span>

                <span className={styles.recentReportBadges}>
                  <span
                    className={[
                      styles.statusBadge,
                      getStatusClass(report.status),
                    ].join(" ")}
                  >
                    {report.status}
                  </span>

                  <span
                    className={[
                      styles.severityBadge,
                      getSeverityClass(report.severity),
                    ].join(" ")}
                  >
                    {report.severity}
                  </span>
                </span>

                <ArrowRight
                  size={15}
                  className={styles.recentReportArrow}
                />
              </button>
            ))}
          </div>
        ) : (
          <div className={styles.overviewEmptyState}>
            <div className={styles.overviewEmptyIcon}>
              <FileText size={22} />
            </div>

            <div className={styles.overviewEmptyContent}>
              <h4>Your community issue tracker starts here.</h4>

              <p>
                No reports have been submitted yet. Create the first
                report to help the community identify and track an issue.
              </p>

              <button
                type="button"
                className={styles.emptyStateAction}
                onClick={onCreateReport}
              >
                Create the first report
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default WrecksOverview;
