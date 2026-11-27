"use client";

import {
  Anchor,
  Plus,
  RefreshCw,
  ShieldAlert,
} from "lucide-react";

import type { WrecksSection } from "./WrecksStudio";

import styles from "../styles/wrecks.module.css";

interface WrecksHeaderProps {
  activeSection: WrecksSection;
  onCreateReport: () => void;
  onRefresh: () => void | Promise<void>;
  refreshing: boolean;
}

const SECTION_LABELS: Record<WrecksSection, string> = {
  overview: "Overview",
  "all-reports": "All reports",
  "my-reports": "My reports",
  releases: "Releases",
};

export function WrecksHeader({
  activeSection,
  onCreateReport,
  onRefresh,
  refreshing,
}: WrecksHeaderProps) {
  return (
    <header className={styles.topbar}>
      <div className={styles.topbarBrand}>
        <div className={styles.brandMark}>
          <Anchor size={18} strokeWidth={2} />
        </div>

        <div className={styles.brandIdentity}>
          <span className={styles.brandName}>THE WRECKS</span>
          <span className={styles.brandSubtitle}>
            HackersHarbor feedback center
          </span>
        </div>
      </div>

      <div className={styles.topbarContext}>
        <span className={styles.contextIndicator}>
          <ShieldAlert size={14} />
        </span>

        <span className={styles.contextLabel}>
          {SECTION_LABELS[activeSection]}
        </span>

        <span className={styles.contextDivider} />

        <span className={styles.contextStatus}>
          Community issue tracker
        </span>
      </div>

      <div className={styles.topbarActions}>
        <button
          type="button"
          className={styles.iconButton}
          onClick={() => void onRefresh()}
          disabled={refreshing}
          aria-label="Refresh Wrecks"
          title="Refresh"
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
          <Plus size={16} strokeWidth={2.2} />
          <span>New report</span>
        </button>
      </div>
    </header>
  );
}
