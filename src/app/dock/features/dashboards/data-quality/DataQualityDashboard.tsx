"use client";

import { useMemo, useState } from "react";
import {
    Activity,
    AlertCircle,
    AlertTriangle,
    CheckCircle2,
    ChevronDown,
    CircleHelp,
    ClipboardCheck,
    Database,
    FileSearch,
    Gauge,
    History,
    Layers3,
    ListFilter,
    RefreshCw,
    Search,
    ShieldCheck,
    SlidersHorizontal,
    Wrench,
} from "lucide-react";

import styles from "./data-quality-dashboard.module.css";

import type {
    DataQualityDashboardProps,
    DataQualityDashboardTab,
    DataQualityDimension,
    DataQualitySeverity,
} from "./data-quality-dashboard.types";

type NavigationItem = {
    id: DataQualityDashboardTab;
    label: string;
    icon: typeof Activity;
};

const navigationItems: NavigationItem[] = [
    { id: "overview", label: "Overview", icon: Gauge },
    { id: "issues", label: "Quality Issues", icon: AlertTriangle },
    { id: "dimensions", label: "Quality Dimensions", icon: Layers3 },
    { id: "detectors", label: "Detectors", icon: FileSearch },
    { id: "recommendations", label: "Recommendations", icon: ClipboardCheck },
    { id: "scan-history", label: "Scan History", icon: History },
];

const dimensions: {
    id: DataQualityDimension;
    label: string;
}[] = [
    { id: "completeness", label: "Completeness" },
    { id: "validity", label: "Validity" },
    { id: "uniqueness", label: "Uniqueness" },
    { id: "consistency", label: "Consistency" },
    { id: "accuracy", label: "Accuracy" },
    { id: "integrity", label: "Integrity" },
    { id: "timeliness", label: "Timeliness" },
    { id: "schema", label: "Schema" },
    { id: "distribution", label: "Distribution" },
];

const severityOptions: {
    value: DataQualitySeverity | "all";
    label: string;
}[] = [
    { value: "all", label: "All severities" },
    { value: "critical", label: "Critical" },
    { value: "high", label: "High" },
    { value: "warning", label: "Warning" },
    { value: "info", label: "Informational" },
];

export default function DataQualityDashboard({
    selectedDatasetId = null,
    onDatasetChange,
}: DataQualityDashboardProps) {
    const [activeTab, setActiveTab] =
        useState<DataQualityDashboardTab>("overview");

    const [searchQuery, setSearchQuery] = useState("");

    const [selectedDimension, setSelectedDimension] =
        useState<DataQualityDimension | "all">("all");

    const [selectedSeverity, setSelectedSeverity] =
        useState<DataQualitySeverity | "all">("all");

    const [datasetMenuOpen, setDatasetMenuOpen] = useState(false);

    const activeNavigation = useMemo(
        () =>
            navigationItems.find((item) => item.id === activeTab) ??
            navigationItems[0],
        [activeTab],
    );

    const handleDatasetSelection = () => {
        setDatasetMenuOpen(false);

        if (selectedDatasetId) {
            onDatasetChange?.(selectedDatasetId);
        }
    };

    const currentDimensionLabel =
        selectedDimension === "all"
            ? "All dimensions"
            : dimensions.find((item) => item.id === selectedDimension)?.label;

    return (
        <section className={styles.dashboard}>
            <header className={styles.header}>
                <div>
                    <div className={styles.eyebrow}>
                        <ShieldCheck size={14} />
                        DATA GOVERNANCE WORKSPACE
                    </div>

                    <h1>Data Quality</h1>

                    <p>
                        Monitor dataset quality, investigate issues and
                        understand the reliability of your data.
                    </p>
                </div>

                <div className={styles.headerActions}>
                    <div className={styles.datasetSelectorWrapper}>
                        <button
                            type="button"
                            className={styles.datasetSelector}
                            onClick={() =>
                                setDatasetMenuOpen((value) => !value)
                            }
                            aria-expanded={datasetMenuOpen}
                        >
                            <Database size={16} />

                            <span>
                                {selectedDatasetId
                                    ? "Selected dataset"
                                    : "Select dataset"}
                            </span>

                            <ChevronDown size={14} />
                        </button>

                        {datasetMenuOpen && (
                            <div className={styles.datasetMenu}>
                                <div className={styles.datasetMenuHeading}>
                                    Dataset
                                </div>

                                <button
                                    type="button"
                                    className={styles.datasetMenuItem}
                                    disabled={!selectedDatasetId}
                                    onClick={handleDatasetSelection}
                                >
                                    <Database size={15} />

                                    {selectedDatasetId
                                        ? "Use selected dataset"
                                        : "Dataset registry integration pending"}
                                </button>
                            </div>
                        )}
                    </div>

                    <button
                        type="button"
                        className={styles.iconButton}
                        title="Run quality scan"
                        aria-label="Run quality scan"
                        disabled
                    >
                        <RefreshCw size={16} />
                    </button>

                    <button
                        type="button"
                        className={styles.iconButton}
                        title="Quality settings"
                        aria-label="Quality settings"
                        disabled
                    >
                        <SlidersHorizontal size={16} />
                    </button>
                </div>
            </header>

            <div className={styles.workspace}>
                <aside className={styles.sidebar}>
                    <div className={styles.sidebarHeading}>
                        QUALITY MANAGEMENT
                    </div>

                    <nav className={styles.navigation}>
                        {navigationItems.map((item) => {
                            const Icon = item.icon;

                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    className={[
                                        styles.navigationItem,
                                        activeTab === item.id
                                            ? styles.navigationItemActive
                                            : "",
                                    ].join(" ")}
                                    onClick={() => setActiveTab(item.id)}
                                >
                                    <Icon size={16} />
                                    <span>{item.label}</span>
                                </button>
                            );
                        })}
                    </nav>

                    <div className={styles.sidebarFooter}>
                        <CircleHelp size={15} />

                        <span>
                            Quality results are generated by the Dock
                            Data Quality Engine.
                        </span>
                    </div>
                </aside>

                <main className={styles.mainContent}>
                    <div className={styles.toolbar}>
                        <div className={styles.breadcrumb}>
                            <span>Data Quality</span>
                            <span className={styles.breadcrumbDivider}>/</span>
                            <strong>{activeNavigation.label}</strong>
                        </div>

                        <div className={styles.toolbarActions}>
                            <label className={styles.searchBox}>
                                <Search size={15} />

                                <input
                                    type="search"
                                    placeholder="Search quality results..."
                                    value={searchQuery}
                                    onChange={(event) =>
                                        setSearchQuery(event.target.value)
                                    }
                                />
                            </label>
                        </div>
                    </div>

                    <div className={styles.content}>
                        <div className={styles.sectionHeader}>
                            <div>
                                <h2>{activeNavigation.label}</h2>

                                <p>
                                    {activeTab === "overview"
                                        ? "A consolidated view of dataset quality and scan results."
                                        : `Inspect ${activeNavigation.label.toLowerCase()} for the selected dataset.`}
                                </p>
                            </div>

                            {activeTab === "issues" && (
                                <div className={styles.filters}>
                                    <select
                                        value={selectedDimension}
                                        onChange={(event) =>
                                            setSelectedDimension(
                                                event.target.value as
                                                    | DataQualityDimension
                                                    | "all",
                                            )
                                        }
                                        aria-label="Filter by dimension"
                                    >
                                        <option value="all">
                                            All dimensions
                                        </option>

                                        {dimensions.map((dimension) => (
                                            <option
                                                key={dimension.id}
                                                value={dimension.id}
                                            >
                                                {dimension.label}
                                            </option>
                                        ))}
                                    </select>

                                    <select
                                        value={selectedSeverity}
                                        onChange={(event) =>
                                            setSelectedSeverity(
                                                event.target.value as
                                                    | DataQualitySeverity
                                                    | "all",
                                            )
                                        }
                                        aria-label="Filter by severity"
                                    >
                                        {severityOptions.map((option) => (
                                            <option
                                                key={option.value}
                                                value={option.value}
                                            >
                                                {option.label}
                                            </option>
                                        ))}
                                    </select>

                                    <button
                                        type="button"
                                        className={styles.filterButton}
                                        title="Additional filters"
                                        disabled
                                    >
                                        <ListFilter size={15} />
                                    </button>
                                </div>
                            )}
                        </div>

                        {!selectedDatasetId ? (
                            <div className={styles.emptyState}>
                                <div className={styles.emptyStateIcon}>
                                    <ShieldCheck size={27} />
                                </div>

                                <h3>Select a dataset to inspect its quality</h3>

                                <p>
                                    Choose a Dock dataset to run quality
                                    detectors, calculate quality scores,
                                    investigate issues and review
                                    recommendations.
                                </p>

                                <button
                                    type="button"
                                    className={styles.primaryButton}
                                    onClick={() => setDatasetMenuOpen(true)}
                                >
                                    <Database size={16} />
                                    Select dataset
                                </button>

                                <span className={styles.emptyStateHint}>
                                    Results will come from your existing
                                    DataQualityEngine and QualityScorer.
                                </span>
                            </div>
                        ) : (
                            <div className={styles.analysisPlaceholder}>
                                <div className={styles.placeholderIcon}>
                                    {activeTab === "issues" ? (
                                        <AlertCircle size={23} />
                                    ) : activeTab === "recommendations" ? (
                                        <Wrench size={23} />
                                    ) : activeTab === "scan-history" ? (
                                        <History size={23} />
                                    ) : (
                                        <Activity size={23} />
                                    )}
                                </div>

                                <h3>{activeNavigation.label}</h3>

                                <p>
                                    This section is ready for integration with
                                    the Data Quality Engine. Actual scan
                                    results will appear here once connected.
                                </p>

                                {activeTab === "issues" && (
                                    <span className={styles.filterSummary}>
                                        Filters: {currentDimensionLabel} ·{" "}
                                        {severityOptions.find(
                                            (item) =>
                                                item.value === selectedSeverity,
                                        )?.label}
                                    </span>
                                )}

                                <span className={styles.placeholderHint}>
                                    No quality results have been loaded.
                                </span>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </section>
    );
}
