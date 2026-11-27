"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  ClipboardCheck,
  Database,
  FileCheck2,
  FlaskConical,
  Gauge,
  History,
  ListChecks,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import styles from "./ai-evaluation-dashboard.module.css";

import type {
  AIEvaluationDashboardProps,
  AIEvaluationDashboardTab,
} from "./ai-evaluation-dashboard.types";

interface NavigationItem {
  id: AIEvaluationDashboardTab;
  label: string;
  icon: typeof Activity;
}

const navigationItems: NavigationItem[] = [
  { id: "overview", label: "Overview", icon: Activity },
  { id: "evaluations", label: "Evaluations", icon: FlaskConical },
  { id: "test-cases", label: "Test Cases", icon: ListChecks },
  { id: "datasets", label: "Datasets", icon: Database },
  { id: "metrics", label: "Metrics", icon: Gauge },
  { id: "quality-checks", label: "Quality Checks", icon: ShieldCheck },
  { id: "history", label: "History", icon: History },
];

const sectionTitles: Record<AIEvaluationDashboardTab, string> = {
  overview: "AI Evaluation Overview",
  evaluations: "Evaluation Runs",
  "test-cases": "Test Case Library",
  datasets: "Evaluation Datasets",
  metrics: "Evaluation Metrics",
  "quality-checks": "Quality Checks",
  history: "Evaluation History",
};

const sectionDescriptions: Record<AIEvaluationDashboardTab, string> = {
  overview:
    "Monitor evaluation runs, test coverage, model quality, and evaluation activity.",
  evaluations:
    "Review evaluation runs, model versions, test results, and execution status.",
  "test-cases":
    "Manage test cases, expected outputs, actual outputs, and validation results.",
  datasets:
    "Explore datasets used to evaluate AI models and applications.",
  metrics:
    "Review accuracy, relevance, reliability, safety, and performance metrics.",
  "quality-checks":
    "Inspect quality checks, validation rules, and evaluation findings.",
  history:
    "Track evaluation runs, test case changes, and quality check activity.",
};

export default function AIEvaluationDashboard({
  selectedDatasetId = null,
  onDatasetChange,
  onOpenEvaluation,
  onOpenTestCase,
}: AIEvaluationDashboardProps) {
  const [activeTab, setActiveTab] =
    useState<AIEvaluationDashboardTab>("overview");
  const [searchQuery, setSearchQuery] = useState("");

  const activeNavigation = useMemo(
    () => navigationItems.find((item) => item.id === activeTab),
    [activeTab]
  );

  const currentTitle = sectionTitles[activeTab];
  const currentDescription = sectionDescriptions[activeTab];

  const handleTabChange = (tab: AIEvaluationDashboardTab) => {
    setActiveTab(tab);
    setSearchQuery("");
  };

  const hasDataset = Boolean(selectedDatasetId);

  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <div className={styles.headerIdentity}>
          <div className={styles.headerIcon}>
            <ClipboardCheck size={21} />
          </div>

          <div>
            <p className={styles.eyebrow}>DOCK STUDIO / MODEL VALIDATION</p>
            <h1>AI Evaluation</h1>
            <p className={styles.headerDescription}>
              Evaluate model quality, validate outputs, and monitor AI system
              reliability.
            </p>
          </div>
        </div>

        <div className={styles.headerActions}>
          <button
            type="button"
            className={styles.helpButton}
            title="AI evaluation workspace information"
            aria-label="AI evaluation workspace information"
          >
            <CircleHelp size={16} />
          </button>
        </div>
      </header>

      <div className={styles.workspace}>
        <aside className={styles.sidebar}>
          <div className={styles.sidebarHeading}>WORKSPACE</div>

          <nav
            className={styles.navigation}
            aria-label="AI evaluation sections"
          >
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  className={`${styles.navigationItem} ${
                    isActive ? styles.navigationItemActive : ""
                  }`}
                  onClick={() => handleTabChange(item.id)}
                  aria-current={isActive ? "page" : undefined}
                >
                  <Icon size={16} strokeWidth={1.8} />

                  <span className={styles.navigationLabel}>
                    {item.label}
                  </span>

                  {isActive && (
                    <ChevronRight
                      size={14}
                      className={styles.navigationArrow}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className={styles.sidebarFooter}>
            <div className={styles.sidebarFooterIcon}>
              <ShieldCheck size={16} />
            </div>

            <div>
              <strong>Evaluation workspace</strong>
              <span>Quality, reliability, and validation</span>
            </div>
          </div>
        </aside>

        <main className={styles.mainContent}>
          <div className={styles.toolbar}>
            <div className={styles.breadcrumb}>
              <span>AI Evaluation</span>
              <ChevronRight size={13} />
              <strong>{activeNavigation?.label ?? "Overview"}</strong>
            </div>

            <div className={styles.toolbarActions}>
              <label className={styles.searchBox}>
                <Search size={15} />

                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder={`Search ${activeNavigation?.label.toLowerCase() ?? "workspace"}...`}
                  aria-label="Search AI evaluation workspace"
                />
              </label>
            </div>
          </div>

          <section className={styles.content}>
            <div className={styles.sectionHeader}>
              <div>
                <p className={styles.sectionEyebrow}>
                  AI EVALUATION WORKSPACE
                </p>
                <h2>{currentTitle}</h2>
                <p>{currentDescription}</p>
              </div>

              {hasDataset && (
                <div className={styles.datasetStatus}>
                  <Database size={14} />
                  <span>Dataset selected</span>
                </div>
              )}
            </div>

            {activeTab === "overview" ? (
              <div className={styles.overviewContent}>
                <div className={styles.welcomePanel}>
                  <div className={styles.welcomeIcon}>
                    <Sparkles size={21} />
                  </div>

                  <div className={styles.welcomeText}>
                    <h3>Your AI evaluation workspace</h3>
                    <p>
                      Organize evaluation runs, manage test cases, inspect
                      metrics, and monitor quality checks across your AI
                      models and applications.
                    </p>
                  </div>
                </div>

                <div className={styles.metricsGrid}>
                  <div className={styles.metricCard}>
                    <div className={styles.metricHeading}>
                      <span>Evaluations</span>
                      <FlaskConical size={17} />
                    </div>
                    <strong>—</strong>
                    <span>Evaluation runs</span>
                  </div>

                  <div className={styles.metricCard}>
                    <div className={styles.metricHeading}>
                      <span>Test cases</span>
                      <ListChecks size={17} />
                    </div>
                    <strong>—</strong>
                    <span>Available test cases</span>
                  </div>

                  <div className={styles.metricCard}>
                    <div className={styles.metricHeading}>
                      <span>Pass rate</span>
                      <CheckCircle2 size={17} />
                    </div>
                    <strong>—</strong>
                    <span>Completed evaluation results</span>
                  </div>

                  <div className={styles.metricCard}>
                    <div className={styles.metricHeading}>
                      <span>Quality checks</span>
                      <ShieldCheck size={17} />
                    </div>
                    <strong>—</strong>
                    <span>Validation checks</span>
                  </div>
                </div>

                <div className={styles.overviewGrid}>
                  <div className={styles.overviewPanel}>
                    <div className={styles.panelHeader}>
                      <div>
                        <h3>Recent evaluations</h3>
                        <p>Latest model evaluation runs</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleTabChange("evaluations")}
                        className={styles.textAction}
                      >
                        View all
                        <ChevronRight size={14} />
                      </button>
                    </div>

                    <div className={styles.panelEmpty}>
                      <FlaskConical size={21} />
                      <strong>No evaluation data connected</strong>
                      <span>
                        Evaluation runs and their results will appear here
                        when the evaluation data layer is integrated.
                      </span>
                    </div>
                  </div>

                  <div className={styles.overviewPanel}>
                    <div className={styles.panelHeader}>
                      <div>
                        <h3>Test case library</h3>
                        <p>Input and expected output validation</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleTabChange("test-cases")}
                        className={styles.textAction}
                      >
                        Explore
                        <ChevronRight size={14} />
                      </button>
                    </div>

                    <div className={styles.panelEmpty}>
                      <FileCheck2 size={21} />
                      <strong>No test case data connected</strong>
                      <span>
                        Your evaluation test cases will appear here when
                        connected to the test case registry.
                      </span>
                    </div>
                  </div>
                </div>

                <div className={styles.overviewGrid}>
                  <div className={styles.overviewPanel}>
                    <div className={styles.panelHeader}>
                      <div>
                        <h3>Quality checks</h3>
                        <p>Validation and reliability checks</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleTabChange("quality-checks")}
                        className={styles.textAction}
                      >
                        View checks
                        <ChevronRight size={14} />
                      </button>
                    </div>

                    <div className={styles.panelEmpty}>
                      <ShieldCheck size={21} />
                      <strong>No quality check data connected</strong>
                      <span>
                        Quality check results will appear here when the
                        validation layer is integrated.
                      </span>
                    </div>
                  </div>

                  <div className={styles.overviewPanel}>
                    <div className={styles.panelHeader}>
                      <div>
                        <h3>Evaluation findings</h3>
                        <p>Issues and recommendations</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleTabChange("metrics")}
                        className={styles.textAction}
                      >
                        View metrics
                        <ChevronRight size={14} />
                      </button>
                    </div>

                    <div className={styles.panelEmpty}>
                      <AlertTriangle size={21} />
                      <strong>No evaluation findings connected</strong>
                      <span>
                        Findings and metric summaries will appear here when
                        actual evaluation results are available.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className={styles.sectionWorkspace}>
                <div className={styles.sectionWorkspaceIcon}>
                  {activeNavigation && (
                    <activeNavigation.icon size={24} strokeWidth={1.7} />
                  )}
                </div>

                <h3>{currentTitle}</h3>
                <p>{currentDescription}</p>

                <div className={styles.integrationNotice}>
                  <Activity size={15} />
                  <span>
                    This section is ready for integration with the AI
                    evaluation engine, test case registry, datasets, and
                    stored evaluation results.
                  </span>
                </div>

                {searchQuery.trim() && (
                  <p className={styles.searchHint}>
                    Search: &quot;{searchQuery.trim()}&quot;
                  </p>
                )}

                {activeTab === "datasets" && hasDataset && (
                  <div className={styles.datasetNotice}>
                    <Database size={15} />
                    <span>Selected dataset ID: {selectedDatasetId}</span>
                  </div>
                )}
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
