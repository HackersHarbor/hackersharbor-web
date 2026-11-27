"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  BrainCircuit,
  ChevronRight,
  CircleHelp,
  Clock3,
  Cpu,
  Database,
  FlaskConical,
  Gauge,
  History,
  Network,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import styles from "./deep-learning-dashboard.module.css";

import type {
  DeepLearningDashboardProps,
  DeepLearningDashboardTab,
} from "./deep-learning-dashboard.types";

interface NavigationItem {
  id: DeepLearningDashboardTab;
  label: string;
  icon: typeof Activity;
}

const navigationItems: NavigationItem[] = [
  { id: "overview", label: "Overview", icon: Activity },
  { id: "experiments", label: "Experiments", icon: FlaskConical },
  { id: "architectures", label: "Architectures", icon: Network },
  { id: "models", label: "Models", icon: BrainCircuit },
  { id: "training", label: "Training", icon: Cpu },
  { id: "evaluation", label: "Evaluation", icon: Gauge },
  { id: "history", label: "History", icon: History },
];

const sectionTitles: Record<DeepLearningDashboardTab, string> = {
  overview: "Deep Learning Overview",
  experiments: "Experiment History",
  architectures: "Network Architectures",
  models: "Model Library",
  training: "Training Runs",
  evaluation: "Model Evaluation",
  history: "Workspace History",
};

const sectionDescriptions: Record<DeepLearningDashboardTab, string> = {
  overview:
    "Monitor neural network experiments, training activity, and saved models.",
  experiments:
    "Review deep learning experiments, configurations, and results.",
  architectures:
    "Explore neural network architectures and their layer configurations.",
  models:
    "Manage trained neural network models and saved configurations.",
  training:
    "Monitor training runs, epochs, loss, and validation progress.",
  evaluation:
    "Review evaluation metrics and compare model performance.",
  history:
    "Track architecture, experiment, training, and evaluation activity.",
};

export default function DeepLearningDashboard({
  selectedDatasetId = null,
  onDatasetChange,
  onOpenExperiment,
  onOpenModel,
  onOpenTrainingRun,
}: DeepLearningDashboardProps) {
  const [activeTab, setActiveTab] =
    useState<DeepLearningDashboardTab>("overview");
  const [searchQuery, setSearchQuery] = useState("");

  const activeNavigation = useMemo(
    () => navigationItems.find((item) => item.id === activeTab),
    [activeTab]
  );

  const currentTitle = sectionTitles[activeTab];
  const currentDescription = sectionDescriptions[activeTab];

  const handleTabChange = (tab: DeepLearningDashboardTab) => {
    setActiveTab(tab);
    setSearchQuery("");
  };

  const hasDataset = Boolean(selectedDatasetId);

  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <div className={styles.headerIdentity}>
          <div className={styles.headerIcon}>
            <BrainCircuit size={21} />
          </div>

          <div>
            <p className={styles.eyebrow}>DOCK STUDIO / ADVANCED ANALYTICS</p>
            <h1>Deep Learning</h1>
            <p className={styles.headerDescription}>
              Design neural networks, train deep learning models, and evaluate
              their performance.
            </p>
          </div>
        </div>

        <div className={styles.headerActions}>
          <button
            type="button"
            className={styles.helpButton}
            title="Deep learning workspace information"
            aria-label="Deep learning workspace information"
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
            aria-label="Deep learning sections"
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
              <strong>Neural network workspace</strong>
              <span>Architectures, training, and evaluation</span>
            </div>
          </div>
        </aside>

        <main className={styles.mainContent}>
          <div className={styles.toolbar}>
            <div className={styles.breadcrumb}>
              <span>Deep Learning</span>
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
                  aria-label="Search deep learning workspace"
                />
              </label>
            </div>
          </div>

          <section className={styles.content}>
            <div className={styles.sectionHeader}>
              <div>
                <p className={styles.sectionEyebrow}>
                  DEEP LEARNING WORKSPACE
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
                    <h3>Your deep learning workspace</h3>
                    <p>
                      Manage neural network architectures, experiments,
                      training runs, saved models, and evaluation results
                      through one dedicated workspace.
                    </p>
                  </div>
                </div>

                <div className={styles.metricsGrid}>
                  <div className={styles.metricCard}>
                    <div className={styles.metricHeading}>
                      <span>Experiments</span>
                      <FlaskConical size={17} />
                    </div>
                    <strong>—</strong>
                    <span>Deep learning experiments</span>
                  </div>

                  <div className={styles.metricCard}>
                    <div className={styles.metricHeading}>
                      <span>Architectures</span>
                      <Network size={17} />
                    </div>
                    <strong>—</strong>
                    <span>Network configurations</span>
                  </div>

                  <div className={styles.metricCard}>
                    <div className={styles.metricHeading}>
                      <span>Trained models</span>
                      <BrainCircuit size={17} />
                    </div>
                    <strong>—</strong>
                    <span>Saved neural networks</span>
                  </div>

                  <div className={styles.metricCard}>
                    <div className={styles.metricHeading}>
                      <span>Training runs</span>
                      <Activity size={17} />
                    </div>
                    <strong>—</strong>
                    <span>Training activity</span>
                  </div>
                </div>

                <div className={styles.overviewGrid}>
                  <div className={styles.overviewPanel}>
                    <div className={styles.panelHeader}>
                      <div>
                        <h3>Recent experiments</h3>
                        <p>Latest deep learning experiments</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleTabChange("experiments")}
                        className={styles.textAction}
                      >
                        View all
                        <ChevronRight size={14} />
                      </button>
                    </div>

                    <div className={styles.panelEmpty}>
                      <FlaskConical size={21} />
                      <strong>No experiment data connected</strong>
                      <span>
                        Your deep learning experiments will appear here when
                        experiment data is integrated.
                      </span>
                    </div>
                  </div>

                  <div className={styles.overviewPanel}>
                    <div className={styles.panelHeader}>
                      <div>
                        <h3>Architecture library</h3>
                        <p>Neural network configurations</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleTabChange("architectures")}
                        className={styles.textAction}
                      >
                        Explore
                        <ChevronRight size={14} />
                      </button>
                    </div>

                    <div className={styles.panelEmpty}>
                      <Network size={21} />
                      <strong>No architecture data connected</strong>
                      <span>
                        Your network architecture configurations will appear
                        here when connected.
                      </span>
                    </div>
                  </div>
                </div>

                <div className={styles.overviewPanel}>
                  <div className={styles.panelHeader}>
                    <div>
                      <h3>Training activity</h3>
                      <p>Epoch progress and model training status</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleTabChange("training")}
                      className={styles.textAction}
                    >
                      View training
                      <ChevronRight size={14} />
                    </button>
                  </div>

                  <div className={styles.performanceEmpty}>
                    <Clock3 size={20} />
                    <span>
                      Training runs and epoch metrics will appear here when
                      training history is connected.
                    </span>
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
                    This section is ready for integration with the deep
                    learning data layer and its training, architecture, and
                    model records.
                  </span>
                </div>

                {searchQuery.trim() && (
                  <p className={styles.searchHint}>
                    Search: &quot;{searchQuery.trim()}&quot;
                  </p>
                )}

                {(activeTab as string) === "datasets" && hasDataset && (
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
