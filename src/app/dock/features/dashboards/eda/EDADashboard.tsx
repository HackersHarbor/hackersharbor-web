"use client";

import { useMemo, useState } from "react";
import {
    Activity,
    BarChart3,
    ChartColumn,
    ChartScatter,
    ChevronDown,
    Database,
    FileSpreadsheet,
    GitBranch,
    Info,
    Layers3,
    RefreshCw,
    Search,
    SlidersHorizontal,
} from "lucide-react";

import styles from "./eda-dashboard.module.css";

import type {
    EDADashboardProps,
    EDADashboardTab,
} from "./eda-dashboard.types";

type DashboardNavigationItem = {
    id: EDADashboardTab;
    label: string;
    description: string;
    icon: typeof Activity;
};

const navigationItems: DashboardNavigationItem[] = [
    {
        id: "overview",
        label: "Overview",
        description: "Dataset overview and profiling",
        icon: Layers3,
    },
    {
        id: "statistics",
        label: "Statistics",
        description: "Descriptive statistical analysis",
        icon: BarChart3,
    },
    {
        id: "distributions",
        label: "Distributions",
        description: "Explore numerical and categorical distributions",
        icon: ChartColumn,
    },
    {
        id: "correlations",
        label: "Correlations",
        description: "Discover relationships between variables",
        icon: GitBranch,
    },
    {
        id: "missing-values",
        label: "Missing Values",
        description: "Inspect missing data patterns",
        icon: Database,
    },
    {
        id: "outliers",
        label: "Outliers",
        description: "Identify unusual observations",
        icon: Activity,
    },
    {
        id: "relationships",
        label: "Relationships",
        description: "Compare variables and patterns",
        icon: ChartScatter,
    },
];

export default function EDADashboard({
    selectedDatasetId = null,
    onDatasetChange,
}: EDADashboardProps) {
    const [activeTab, setActiveTab] =
        useState<EDADashboardTab>("overview");

    const [searchQuery, setSearchQuery] = useState("");

    const [datasetMenuOpen, setDatasetMenuOpen] = useState(false);

    const activeNavigationItem = useMemo(
        () =>
            navigationItems.find((item) => item.id === activeTab) ??
            navigationItems[0],
        [activeTab],
    );

    const filteredNavigation = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        if (!query) return navigationItems;

        return navigationItems.filter(
            (item) =>
                item.label.toLowerCase().includes(query) ||
                item.description.toLowerCase().includes(query),
        );
    }, [searchQuery]);

    const handleDatasetSelection = () => {
        setDatasetMenuOpen(false);

        // Dataset selection will be connected to the Dock dataset registry.
        // The callback is intentionally not invoked without an actual dataset ID.
        if (selectedDatasetId) {
            onDatasetChange?.(selectedDatasetId);
        }
    };

    return (
        <section className={styles.dashboard}>
            <header className={styles.header}>
                <div className={styles.headerMain}>
                    <div className={styles.eyebrow}>
                        <span className={styles.eyebrowIcon}>
                            <Activity size={14} />
                        </span>
                        ANALYTICS WORKSPACE
                    </div>

                    <h1>Exploratory Data Analysis</h1>

                    <p className={styles.subtitle}>
                        Explore your dataset, understand distributions,
                        discover relationships and uncover statistical patterns.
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

                            <ChevronDown
                                size={15}
                                className={
                                    datasetMenuOpen ? styles.rotated : ""
                                }
                            />
                        </button>

                        {datasetMenuOpen && (
                            <div className={styles.datasetMenu}>
                                <div className={styles.datasetMenuHeader}>
                                    Dataset selection
                                </div>

                                <button
                                    type="button"
                                    className={styles.datasetMenuItem}
                                    onClick={handleDatasetSelection}
                                    disabled={!selectedDatasetId}
                                >
                                    <FileSpreadsheet size={16} />

                                    <span>
                                        {selectedDatasetId
                                            ? "Use selected dataset"
                                            : "Dataset registry integration pending"}
                                    </span>
                                </button>
                            </div>
                        )}
                    </div>

                    <button
                        type="button"
                        className={styles.iconButton}
                        title="Refresh analysis"
                        aria-label="Refresh analysis"
                        disabled
                    >
                        <RefreshCw size={16} />
                    </button>

                    <button
                        type="button"
                        className={styles.iconButton}
                        title="Analysis settings"
                        aria-label="Analysis settings"
                        disabled
                    >
                        <SlidersHorizontal size={16} />
                    </button>
                </div>
            </header>

            <div className={styles.workspace}>
                <aside className={styles.sidebar}>
                    <div className={styles.sidebarHeading}>
                        ANALYSIS
                    </div>

                    <div className={styles.navigation}>
                        {navigationItems.map((item) => {
                            const Icon = item.icon;

                            return (
                                <button
                                    type="button"
                                    key={item.id}
                                    className={[
                                        styles.navigationItem,
                                        activeTab === item.id
                                            ? styles.navigationItemActive
                                            : "",
                                    ].join(" ")}
                                    onClick={() => setActiveTab(item.id)}
                                >
                                    <Icon size={17} />

                                    <span>{item.label}</span>
                                </button>
                            );
                        })}
                    </div>

                    <div className={styles.sidebarFooter}>
                        <Info size={14} />

                        <span>
                            Analysis will use the selected Dock dataset.
                        </span>
                    </div>
                </aside>

                <main className={styles.mainContent}>
                    <div className={styles.contentToolbar}>
                        <div className={styles.breadcrumb}>
                            <span>EDA</span>
                            <span className={styles.breadcrumbDivider}>/</span>
                            <strong>{activeNavigationItem.label}</strong>
                        </div>

                        <div className={styles.toolbarActions}>
                            <label className={styles.searchBox}>
                                <Search size={15} />

                                <input
                                    type="search"
                                    placeholder="Search analysis sections..."
                                    value={searchQuery}
                                    onChange={(event) =>
                                        setSearchQuery(event.target.value)
                                    }
                                />
                            </label>
                        </div>
                    </div>

                    <div className={styles.contentBody}>
                        {searchQuery.trim() && (
                            <div className={styles.searchResults}>
                                <span>
                                    {filteredNavigation.length} matching sections
                                </span>

                                {filteredNavigation.map((item) => (
                                    <button
                                        type="button"
                                        key={item.id}
                                        onClick={() => {
                                            setActiveTab(item.id);
                                            setSearchQuery("");
                                        }}
                                    >
                                        {item.label}
                                    </button>
                                ))}
                            </div>
                        )}

                        <div className={styles.sectionHeader}>
                            <div>
                                <h2>{activeNavigationItem.label}</h2>

                                <p>
                                    {activeNavigationItem.description}
                                </p>
                            </div>
                        </div>

                        {!selectedDatasetId ? (
                            <div className={styles.emptyState}>
                                <div className={styles.emptyStateIcon}>
                                    <Database size={26} />
                                </div>

                                <h3>Select a dataset to begin</h3>

                                <p>
                                    Choose a dataset from your Dock workspace
                                    to start exploring its structure,
                                    distributions, statistics and relationships.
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
                                    Your existing Dock datasets will be available
                                    after dataset registry integration.
                                </span>
                            </div>
                        ) : (
                            <div className={styles.analysisPlaceholder}>
                                <div className={styles.placeholderIcon}>
                                    <BarChart3 size={23} />
                                </div>

                                <h3>{activeNavigationItem.label}</h3>

                                <p>
                                    This analysis workspace is ready for
                                    implementation. Its results will be
                                    calculated from the selected dataset.
                                </p>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </section>
    );
}
