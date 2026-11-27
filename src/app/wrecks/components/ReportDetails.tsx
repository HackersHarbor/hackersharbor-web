
"use client";

import {
  AlertCircle,
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  MessageSquare,
  ShieldAlert,
  ThumbsUp,
} from "lucide-react";

import ReactMarkdown from "react-markdown";

import { useWrecksVotes } from "../hooks/useWrecksVotes";

import { ReportComments } from "./ReportComments";
import { MarkdownCodeBlock } from "./MarkdownCodeBlock";

import type {
  WrecksReportWithStats,
} from "../types/wrecks.types";

import styles from "../styles/wrecks.module.css";

interface ReportDetailsProps {
  report: WrecksReportWithStats;
  onClose: () => void;
  onReportUpdated: () => void | Promise<void>;
}

function formatDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Unknown date";
  }

  return new Intl.DateTimeFormat(undefined, {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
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

export function ReportDetails({
  report,
  onClose,
  onReportUpdated,
}: ReportDetailsProps) {
  const {
    voteState,
    loading: voteLoading,
    voting,
    error: voteError,
    toggleVote,
  } = useWrecksVotes(report.id);

  const handleVote = async (): Promise<void> => {
    try {
      await toggleVote();
    } catch {
      // The vote hook exposes the error to the interface.
      return;
    }

    // The vote succeeded. Refresh the parent report separately so
    // a refresh failure cannot misrepresent the vote as unsuccessful.
    try {
      await onReportUpdated();
    } catch {
      // The local vote state remains valid even if the parent refresh fails.
    }
  };

  return (
    <aside className={styles.reportDetails}>
      <div className={styles.reportDetailsHeader}>
        <button
          type="button"
          className={styles.detailsBackButton}
          onClick={onClose}
        >
          <ArrowLeft size={15} />
          <span>Back to reports</span>
        </button>

        <span className={styles.detailsHeaderLabel}>
          REPORT DETAILS
        </span>
      </div>

      <div className={styles.reportDetailsBody}>
        <div className={styles.detailsCategory}>
          <FileText size={14} />
          <span>{report.category}</span>
        </div>

        <h2 className={styles.detailsTitle}>
          {report.title}
        </h2>

        <div className={styles.detailsBadges}>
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
            {report.severity} severity
          </span>
        </div>

        <div className={styles.detailsMetadata}>
          <div className={styles.detailsMetadataItem}>
            <CalendarDays size={14} />
            <span>
              Submitted {formatDate(report.created_at)}
            </span>
          </div>

          <div className={styles.detailsMetadataItem}>
            <Clock3 size={14} />
            <span>
              Updated {formatDate(report.updated_at)}
            </span>
          </div>
        </div>

        <section className={styles.detailsSection}>
          <div className={styles.detailsSectionHeading}>
            <h3>Description</h3>
          </div>

          <div className={styles.detailsDescription}>
            <ReactMarkdown
              components={{
                pre({ children }) {
                  return <>{children}</>;
                },

                code({ className, children, ...props }) {
                  const languageMatch = /language-([\w+-]+)/.exec(
                    className || ""
                  );

                  const isCodeBlock =
                    Boolean(languageMatch) ||
                    String(children).endsWith("\n");

                  if (isCodeBlock) {
                    return (
                      <MarkdownCodeBlock
                        language={languageMatch?.[1]}
                      >
                        {children}
                      </MarkdownCodeBlock>
                    );
                  }

                  return (
                    <code {...props}>
                      {children}
                    </code>
                  );
                },
              }}
            >
              {report.description}
            </ReactMarkdown>
          </div>
        </section>

        <section className={styles.detailsEngagement}>
          <div className={styles.engagementStat}>
            <ThumbsUp size={15} />
            <span>
              {voteLoading
                ? "..."
                : voteState.voteCount.toLocaleString()}{" "}
              votes
            </span>
          </div>

          <div className={styles.engagementStat}>
            <MessageSquare size={15} />
            <span>
              {report.comment_count.toLocaleString()} comments
            </span>
          </div>

          <button
            type="button"
            className={[
              styles.voteButton,
              voteState.hasVoted ? styles.voteButtonActive : "",
            ]
              .filter(Boolean)
              .join(" ")}
            onClick={() => void handleVote()}
            disabled={voteLoading || voting}
          >
            <ThumbsUp size={15} />
            {voting
              ? "Saving..."
              : voteState.hasVoted
                ? "Remove vote"
                : "Upvote"}
          </button>
        </section>

        {voteError && (
          <div className={styles.inlineError} role="alert">
            <AlertCircle size={15} />
            <span>{voteError}</span>
          </div>
        )}

        <div className={styles.detailsInfoNotice}>
          {report.status === "Resolved" || report.status === "Closed" ? (
            <>
              <CheckCircle2 size={15} />
              <span>
                This report has been marked as {report.status.toLowerCase()}.
              </span>
            </>
          ) : (
            <>
              <ShieldAlert size={15} />
              <span>
                Report status is managed by the Wrecks moderation process.
              </span>
            </>
          )}
        </div>

        <ReportComments
          reportId={report.id}
          onCommentsChanged={onReportUpdated}
        />
      </div>
    </aside>
  );
}
