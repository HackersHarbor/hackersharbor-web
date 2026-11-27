"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import {

  Activity,

  BarChart3,

  BookOpen,

  Database,

  FileCode2,

  FlaskConical,

  ChartNoAxesCombined,

  Network,

  ClipboardCheck,

  Layers,

  LayoutDashboard,

  Menu,

  Plus,

  Settings,

  Settings2,

  ShieldCheck,

  Sparkles,

  SquareTerminal,

  Table2,

} from "lucide-react";

import { DOCK_NAVIGATION } from "../constants/navigation";

import type { StudioSection } from "../types/navigation";

import styles from "./dock.module.css";

import DataExplorer from "../features/explorer/DataExplorer";
import EDAWorkspace from "../features/explorer/EDAWorkspace";

import StatisticsWorkbench from "../features/statistics/StatisticsWorkbench";

import MachineLearningWorkbench from "../features/machine-learning/MachineLearningWorkbench";

import PythonMLWorkbench from "../features/python-ml/PythonMLWorkbench";

import EDADashboard from "../features/dashboards/eda/EDADashboard";

import DataQualityDashboard from "../features/dashboards/data-quality/DataQualityDashboard";

import MachineLearningDashboard from "../features/dashboards/machine-learning/MachineLearningDashboard";

import DeepLearningDashboard from "../features/dashboards/deep-learning/DeepLearningDashboard";

import AIEvaluationDashboard from "../features/dashboards/ai-evaluation/AIEvaluationDashboard";

import { useDatasets } from "../hooks/useDatasets";
import { datasetRegistry } from "../services/datasets/DatasetRegistry";

import DockSidebar from "./DockSidebar";

import OverviewContent from "./OverviewContent";

type MLWorkbenchSelectionRequest = {

  type: "experiment" | "model";

  id: string;

  requestId: number;

};

const sectionIcons: Record<StudioSection, typeof Activity> = {

  overview: LayoutDashboard,

  explorer: Table2,

  "sql-editor": SquareTerminal,

  "python-editor": FileCode2,

  notebooks: FileCode2,

  statistics: BarChart3,
  "eda-workspace": ChartNoAxesCombined,

  eda: FlaskConical,

  "data-quality": ShieldCheck,

  "machine-learning-dashboard": ChartNoAxesCombined,

  "machine-learning": Sparkles,

  "python-ml": FileCode2,

  "deep-learning": Layers,

  "deep-learning-dashboard": Network,

  "ai-evaluation": ShieldCheck,

  "ai-evaluation-dashboard": ClipboardCheck,

  settings: Settings,

};

const sectionDescriptions: Record<StudioSection, string> = {

  overview: "Your data work, experiments, and recent activity.",

  explorer: "Inspect datasets, understand schemas, and validate data quality.",

  "sql-editor": "Write, execute, and explore SQL queries against your datasets.",

  "python-editor": "Write and execute Python code against your datasets.",

  notebooks: "Explore data with executable Python and SQL notebooks.",

  statistics: "Understand distributions, relationships, and statistical evidence.",
  "eda-workspace": "Profile datasets, inspect statistics, and explore correlations.",

  eda: "Explore distributions, missing values, correlations, and relationships.",

  "data-quality": "Monitor data quality, investigate issues, and review scan findings.",

  "machine-learning-dashboard": "Review machine-learning experiments, models, and performance.",

  "machine-learning": "Build, compare, and evaluate machine-learning models.",

  "python-ml": "Build and execute machine-learning workflows with Python.",

  "deep-learning": "Track training runs, model behavior, and experiments.",

  "deep-learning-dashboard": "Review deep-learning experiments, architectures, and training activity.",

  "ai-evaluation": "Evaluate model responses against measurable criteria.",

  "ai-evaluation-dashboard": "Review evaluation runs, test cases, and model quality.",

  settings: "Configure your Dock workspace preferences.",

};

export default function DockStudio() {

  const { datasets } = useDatasets();

  const [dashboardDatasetId, setDashboardDatasetId] = useState<string | null>(null);

  useEffect(() => {

    if (datasets.length === 0) {

      setDashboardDatasetId(null);

      return;

    }

    if (!dashboardDatasetId || !datasets.some((dataset) => dataset.id === dashboardDatasetId)) {

      setDashboardDatasetId(datasets[0].id);

    }

  }, [datasets, dashboardDatasetId]);

  const [activeSection, setActiveSection] =

    useState<StudioSection>("overview");

  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const [searchOpen, setSearchOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");

  const [workspaceMenuOpen, setWorkspaceMenuOpen] = useState(false);

  const [activeNavSection, setActiveNavSection] = useState<StudioSection>("overview");

  const [sqlEditorRequest, setSqlEditorRequest] = useState(0);

  const [pythonEditorRequest, setPythonEditorRequest] = useState(0);

  const searchInputRef = useRef<HTMLInputElement>(null);

  const [mlSelectionRequest, setMlSelectionRequest] =

    useState<(MLWorkbenchSelectionRequest & { datasetId: string | null }) | null>(null);

  const openMLWorkbenchRecord = useCallback(

    (type: "experiment" | "model", id: string) => {

      setMlSelectionRequest({

        type,

        id,

        requestId: Date.now(),

        datasetId: dashboardDatasetId,

      });

      setActiveNavSection("machine-learning");

      setActiveSection("machine-learning");

      setSidebarCollapsed(false);

      setMobileSidebarOpen(false);

      setSearchOpen(false);

      setSearchQuery("");

      setWorkspaceMenuOpen(false);

    },

    [dashboardDatasetId],

  );

  useEffect(() => {

    const handleMLWorkbenchRequest = (

      event: Event,

    ) => {

      const customEvent = event as CustomEvent<

        MLWorkbenchSelectionRequest & { datasetId?: string | null }

      >;

      const request = customEvent.detail;

      if (!request || !request.id || !request.requestId) return;

      setMlSelectionRequest({

        type: request.type,

        id: request.id,

        requestId: request.requestId,

        datasetId: request.datasetId ?? null,

      });

      if (request.datasetId) {

        setDashboardDatasetId(request.datasetId);

      }

      setActiveNavSection("machine-learning");

      setActiveSection("machine-learning");

      setSidebarCollapsed(false);

      setMobileSidebarOpen(false);

      setSearchOpen(false);

      setSearchQuery("");

      setWorkspaceMenuOpen(false);

    };

    window.addEventListener(

      "hackersharbor:ml-open-workbench",

      handleMLWorkbenchRequest,

    );

    return () => {

      window.removeEventListener(

        "hackersharbor:ml-open-workbench",

        handleMLWorkbenchRequest,

      );

    };

  }, []);

  // A blog article stores its Python or SQL snippet before navigating to /dock.

  // Open the Explorer immediately when that handoff exists so DataExplorer

  // mounts and can consume the snippet into the appropriate editor tab.

  useEffect(() => {

    const storageKey = "hackersharbor:dock:blog-snippet:v1";

    try {

      const rawSnippet = window.sessionStorage.getItem(storageKey);

      if (!rawSnippet) return;

      const snippet = JSON.parse(rawSnippet) as {

        code?: unknown;

        language?: unknown;

      };

      if (

        typeof snippet.code !== "string" ||

        !snippet.code.trim() ||

        snippet.code.length > 100_000 ||

        (snippet.language !== "sql" && snippet.language !== "python")

      ) {

        return;

      }

      setActiveSection("explorer");

      setActiveNavSection(

        snippet.language === "sql" ? "sql-editor" : "python-editor"

      );

      setSidebarCollapsed(true);

      setMobileSidebarOpen(false);

    } catch (error) {

      console.error("Could not read the blog code handoff:", error);

    }

  }, []);

  useEffect(() => {

    function handleGlobalKeyDown(event: KeyboardEvent) {

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {

        event.preventDefault();

        setWorkspaceMenuOpen(false);

        setSearchOpen(true);

      } else if (event.key === "Escape") {

        setSearchOpen(false);

        setWorkspaceMenuOpen(false);

      }

    }

    window.addEventListener("keydown", handleGlobalKeyDown);

    return () => window.removeEventListener("keydown", handleGlobalKeyDown);

  }, []);

  useEffect(() => {

    if (!searchOpen) return;

    const frame = window.requestAnimationFrame(() => searchInputRef.current?.focus());

    return () => window.cancelAnimationFrame(frame);

  }, [searchOpen]);

  const activeItem = useMemo(

    () => DOCK_NAVIGATION.find((item) => item.id === activeSection),

    [activeSection],

  );

  const filteredNavigation = useMemo(() => {

    const query = searchQuery.trim().toLowerCase();

    if (!query) return DOCK_NAVIGATION;

    return DOCK_NAVIGATION.filter(

      (item) =>

        item.label.toLowerCase().includes(query) ||

        item.description.toLowerCase().includes(query),

    );

  }, [searchQuery]);

  const handleActiveEditorChange = useCallback(

    (section: StudioSection) => {

      setActiveNavSection(section);

    },

    [],

  );

  function navigate(section: StudioSection) {

    // SQL Editor is a navigation shortcut into the SQL editor already owned by Data Explorer.

    // Keep the Explorer mounted so its query tabs, editor state, and results remain intact.

    setActiveNavSection(section);

    if (section === "sql-editor") setSqlEditorRequest((current) => current + 1);

    if (section === "python-editor") setPythonEditorRequest((current) => current + 1);

    const isEditorShortcut = section === "sql-editor" || section === "python-editor";

    setActiveSection(isEditorShortcut ? "explorer" : section);

    setSidebarCollapsed(section === "explorer" || isEditorShortcut);

    setMobileSidebarOpen(false);

    setSearchOpen(false);

    setSearchQuery("");

  }

  return (

    <main

      className={styles.studio}

      data-theme="dark"

      style={{ display: "flex", flexDirection: "column", width: "100%", height: "100dvh", minHeight: 0, overflow: "hidden" }}

    >

      <div className={styles.ambient} aria-hidden="true" />

      <header className={styles.topbar}>

        <div className={styles.brandArea}>

          <button

            type="button"

            className={styles.iconButton}

            onClick={() => {

              if (typeof window !== "undefined" && window.matchMedia("(max-width: 760px)").matches) {

                setMobileSidebarOpen(true);

              } else {

                setSidebarCollapsed((value) => !value);

              }

            }}

            aria-label="Toggle navigation"

            title="Toggle navigation"

          >

            <Menu size={17} />

          </button>

          <div className={styles.brandMark}>

            <img

              src="data:image/png;base64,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"

              alt="HackersHarbor lighthouse logo"

              width={34}

              height={34}

              draggable={false}

            />

          </div>

          <div className={styles.brandText}>

            <span className={styles.brandName}>HackersHarbor</span>

            <span className={styles.brandProduct}>DOCK ANALYTICS</span>

          </div>

          <span className={styles.brandDivider} />

          <div

            className={styles.workspaceSwitcher}

            onBlur={(event) => {

              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {

                setWorkspaceMenuOpen(false);

              }

            }}

          >

            <button

              type="button"

              className={styles.projectButton}

              aria-haspopup="menu"

              aria-expanded={workspaceMenuOpen}

              onClick={() => {

                setSearchOpen(false);

                setWorkspaceMenuOpen((value) => !value);

              }}

            >

              <span>Personal workspace</span>

            </button>

            {workspaceMenuOpen && (

              <div className={styles.workspaceMenu} role="menu" aria-label="Workspace options">

                <div className={styles.workspaceMenuHeading}>Current workspace</div>

                <button

                  type="button"

                  className={styles.workspaceMenuItem}

                  role="menuitem"

                  onClick={() => setWorkspaceMenuOpen(false)}

                >

                  Personal workspace

                  <span className={styles.workspaceSelected}>Current</span>

                </button>

                <div className={styles.workspaceMenuDivider} />

                <button

                  type="button"

                  className={styles.workspaceMenuItem}

                  role="menuitem"

                  onClick={() => {

                    setWorkspaceMenuOpen(false);

                    navigate("settings");

                  }}

                >

                  Workspace settings

                </button>

              </div>

            )}

          </div>

        </div>

        <div className={styles.topbarActions}>

          <button

            type="button"

            className={styles.searchButton}

            onClick={() => {

              setWorkspaceMenuOpen(false);

              setSearchOpen(true);

            }}

            aria-label="Search workspace"

            aria-haspopup="dialog"

            aria-expanded={searchOpen}

          >

            <span>Search workspace</span>

            <kbd>Ctrl K</kbd>

          </button>

        </div>

      </header>

      <div

          className={styles.workspace}

          style={{ display: "flex", flex: "1 1 0", width: "100%", minWidth: 0, minHeight: 0, alignItems: "stretch", overflow: "hidden" }}

        >

        <DockSidebar

          activeSection={activeNavSection}

          collapsed={sidebarCollapsed}

          onToggleCollapsed={() => setSidebarCollapsed((value) => !value)}

          onNavigate={navigate}

          mobileOpen={mobileSidebarOpen}

          onCloseMobile={() => setMobileSidebarOpen(false)}

          datasetsCount={datasets.length}

          notebooksCount={0}

          accountName="Personal account"

          accountInitials="H"

        />

        <section

          className={styles.mainPanel}

          style={{ display: "flex", flex: "1 1 0", flexDirection: "column", minWidth: 0, minHeight: 0, overflow: "hidden" }}

        >

          <div

            className={styles.pageContent}

            style={{ display: "flex", flex: "1 1 0", flexDirection: "column", width: "100%", minWidth: 0, minHeight: 0, overflow: "hidden" }}

          >

            {activeSection !== "explorer" && activeSection !== "machine-learning-dashboard" && (

              <div className={styles.pageHeading}>

              <div>

                <div className={styles.pageEyebrow}>

                  HACKERSHARBOR <span>/</span> DATA PLATFORM

                </div>

                <h1>{activeItem?.label ?? "Data Explorer"}</h1>

                <p>{sectionDescriptions[activeSection]}</p>

              </div>

              <div className={styles.headingActions}>

                <button

                  type="button"

                  className={styles.primaryButton}

                  onClick={() => navigate("notebooks")}

                >

                  <Plus size={15} />

                  Create notebook

                </button>

              </div>

            </div>

            )}

            {activeSection === "explorer" ? (

              <div

                className={styles.explorerHost}

                style={{ display: "flex", flex: "1 1 0", flexDirection: "column", width: "100%", minWidth: 0, minHeight: 0, overflow: "hidden" }}

              >

                <DataExplorer

                  openSqlEditorRequest={sqlEditorRequest}

                  openPythonEditorRequest={pythonEditorRequest}

                  onActiveEditorChange={handleActiveEditorChange}

                />

              </div>

            ) : activeSection === "overview" ? (

              <OverviewContent onNavigate={navigate} />

            ) : activeSection === "statistics" ? (

              <StatisticsWorkbench />

            ) : activeSection === "machine-learning" ? (

              <MachineLearningWorkbench selectionRequest={mlSelectionRequest} />

            ) : activeSection === "python-ml" ? (

              <PythonMLWorkbench />

            ) : activeSection === "eda-workspace" ? (
              <EDAWorkspace
                datasetName={
                  datasets.find((dataset) => dataset.id === dashboardDatasetId)?.name ??
                  "No dataset selected"
                }
                rows={
                  dashboardDatasetId
                    ? datasetRegistry.getRows(dashboardDatasetId) ?? []
                    : []
                }
                columns={
                  datasets.find((dataset) => dataset.id === dashboardDatasetId)
                    ?.columns.map((column) =>
                      typeof column === "string" ? column : column.name
                    ) ?? []
                }
              />
            ) : activeSection === "eda" ? (
              <EDADashboard selectedDatasetId={dashboardDatasetId} onDatasetChange={setDashboardDatasetId} />

            ) : activeSection === "data-quality" ? (

              <DataQualityDashboard selectedDatasetId={dashboardDatasetId} onDatasetChange={setDashboardDatasetId} />

            ) : activeSection === "machine-learning-dashboard" ? (

              <MachineLearningDashboard

                selectedDatasetId={dashboardDatasetId}

                onDatasetChange={setDashboardDatasetId}

                onOpenExperiment={(experimentId) =>

                  openMLWorkbenchRecord("experiment", experimentId)

                }

                onOpenModel={(modelId) =>

                  openMLWorkbenchRecord("model", modelId)

                }

              />

            ) : activeSection === "deep-learning-dashboard" ? (

              <DeepLearningDashboard selectedDatasetId={dashboardDatasetId} onDatasetChange={setDashboardDatasetId} />

            ) : activeSection === "ai-evaluation-dashboard" ? (

              <AIEvaluationDashboard selectedDatasetId={dashboardDatasetId} onDatasetChange={setDashboardDatasetId} />

            ) : (

              <SectionPlaceholder

                section={activeSection}

                onNavigate={navigate}

              />

            )}

          </div>

        </section>

      </div>

      {searchOpen && (

        <div

          className={styles.modalBackdrop}

          onMouseDown={(event) => {

            if (event.target === event.currentTarget) {

              setSearchOpen(false);

              setSearchQuery("");

            }

          }}

        >

          <section

            className={styles.searchDialog}

            role="dialog"

            aria-modal="true"

            aria-label="Workspace search"

          >

            <div className={styles.searchInputRow}>

              <input

                ref={searchInputRef}

                value={searchQuery}

                onChange={(event) => setSearchQuery(event.target.value)}

                onKeyDown={(event) => {

                  if (event.key === "Enter" && filteredNavigation[0]) {

                    event.preventDefault();

                    navigate(filteredNavigation[0].id);

                  }

                }}

                placeholder="Search workspace sections"

                aria-label="Search workspace sections"

              />

              <button

                type="button"

                className={styles.searchCloseButton}

                onClick={() => {

                  setSearchOpen(false);

                  setSearchQuery("");

                }}

                aria-label="Close search"

              >

                Close

              </button>

            </div>

            <div className={styles.searchResults}>

              <span className={styles.sectionEyebrow}>NAVIGATION</span>

              {filteredNavigation.length > 0 ? (

                filteredNavigation.map((item) => (

                  <button

                    type="button"

                    key={item.id}

                    className={styles.searchResult}

                    onClick={() => navigate(item.id)}

                  >

                    {(() => {

                      const ResultIcon = sectionIcons[item.id];

                      return (

                        <span className={styles.searchResultIcon} aria-hidden="true">

                          <ResultIcon size={16} strokeWidth={1.8} />

                        </span>

                      );

                    })()}

                    <span className={styles.searchResultText}>

                      <strong>{item.label}</strong>

                      <small>{item.description}</small>

                    </span>

                    <span className={styles.searchEnter}>Enter</span>

                  </button>

                ))

              ) : (

                <p className={styles.emptySearch}>

                  No workspace sections match your search.

                </p>

              )}

            </div>

          </section>

        </div>

      )}

    </main>

  );

}

function WorkflowItem({

  icon,

  number,

  title,

  description,

  onClick,

}: {

  icon: React.ReactNode;

  number: string;

  title: string;

  description: string;

  onClick: () => void;

}) {

  return (

    <button

      type="button"

      className={styles.workflowItem}

      onClick={onClick}

    >

      <span className={styles.workflowNumber}>{number}</span>

      <span className={styles.workflowIcon}>{icon}</span>

      <span className={styles.workflowText}>

        <strong>{title}</strong>

        <small>{description}</small>

      </span>

      <span className={styles.workflowArrow} aria-hidden="true">

        →

      </span>

    </button>

  );

}

function Capability({

  title,

  description,

  onClick,

}: {

  title: string;

  description: string;

  onClick: () => void;

}) {

  return (

    <button

      type="button"

      className={styles.capability}

      onClick={onClick}

    >

      <strong>{title}</strong>

      <span>{description}</span>

      <span className={styles.capabilityArrow}>Explore section →</span>

    </button>

  );

}

function SectionPlaceholder({

  section,

  onNavigate,

}: {

  section: StudioSection;

  onNavigate: (section: StudioSection) => void;

}) {

  const sectionCopy: Partial<

    Record<Exclude<StudioSection, "overview">, { title: string; description: string; icon: typeof Database }>

  > = {

    explorer: {

      title: "Explore your data",

      description: "Import CSV files, inspect schemas, preview records, and review data quality.",

      icon: Database,

    },

    "sql-editor": {

      title: "SQL workspace",

      description: "Write, execute, and explore SQL queries against your imported datasets.",

      icon: SquareTerminal,

    },

    "python-editor": {

      title: "Python workspace",

      description: "Write and execute Python code against your imported datasets.",

      icon: FileCode2,

    },

    notebooks: {

      title: "A workspace for your ideas",

      description: "The notebook workspace will bring together Python, SQL, Markdown, cell outputs, and execution feedback.",

      icon: FileCode2,

    },

    statistics: {

      title: "Understand your data",

      description: "Analyze distributions, correlation, descriptive statistics, and statistical tests.",

      icon: Activity,

    },

    "machine-learning": {

      title: "Build and evaluate models",

      description: "Develop model training, evaluation, feature importance, and comparison workflows.",

      icon: Activity,

    },

    "deep-learning": {

      title: "Follow the training process",

      description: "Inspect training curves, experiment history, and model comparisons.",

      icon: Activity,

    },

    "ai-evaluation": {

      title: "Measure AI performance",

      description: "Compare prompts, benchmark datasets, and inspect evaluation results.",

      icon: BookOpen,

    },

    settings: {

      title: "Workspace settings",

      description: "Configure preferences and workspace behavior.",

      icon: Settings2,

    },

  };

  const content = sectionCopy[section as Exclude<StudioSection, "overview">];

  if (!content) return null;

  const Icon = content.icon;

  return (

    <section className={styles.featureLanding}>

      <div className={styles.featureIcon}>

        <Icon size={25} strokeWidth={1.5} />

      </div>

      <span className={styles.sectionEyebrow}>DOCK WORKSPACE</span>

      <h2>{content.title}</h2>

      <p>{content.description}</p>

      {section === "notebooks" ? (

        <div className={styles.activityEmpty}>

          <div className={styles.activityGlyph}>

            <FileCode2 size={20} />

          </div>

          <strong>No notebooks yet</strong>

          <p>

            Your notebooks will appear here when notebook creation is available.

            You will be able to organize Python, SQL, and Markdown analyses in this

            workspace.

          </p>

          <span className={styles.comingSoon}>

            Notebook creation is not connected yet

          </span>

        </div>

      ) : (

        <span className={styles.comingSoon}>Feature integration pending</span>

      )}

      <div className={styles.featureFootnote}>

        This section will connect to its own implementation. No results are simulated.

      </div>

    </section>

  );

}
