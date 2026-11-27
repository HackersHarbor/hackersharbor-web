"use client";

import { useEffect, useState } from "react";

import type { ComponentType } from "react";

import {

  BarChart3,

  BookOpen,

  Brain,

  ChartNoAxesCombined,

  ClipboardCheck,

  FileCode2,

  FlaskConical,

  Folder,

  GitBranch,

  LayoutDashboard,

  Network,

  PanelLeftClose,

  PanelLeftOpen,

  ScanSearch,

  Settings,

  ShieldCheck,

  SquareTerminal,

  Table2,

  X,

} from "lucide-react";

import type { StudioSection } from "../types/navigation";

import styles from "./dock-sidebar.module.css";

type IconProps = {

  size?: number;

  strokeWidth?: number;

  "aria-hidden"?: boolean;

};

type NavIcon = ComponentType<IconProps>;

type DockSidebarProps = {

  activeSection: StudioSection;

  collapsed: boolean;

  onToggleCollapsed: () => void;

  onNavigate: (section: StudioSection) => void;

  mobileOpen: boolean;

  onCloseMobile: () => void;

  datasetsCount?: number;

  notebooksCount?: number;

  accountName?: string;

  accountInitials?: string;

};

type NavItem = {

  label: string;

  icon: NavIcon;

  section?: StudioSection;

  count?: number;

  soon?: boolean;

};

const PYTHON_LOGO =

  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEQAAABECAYAAAA4E5OyAAAEkUlEQVR4nO2b32sdRRTHP/feWAKCPyihGIs1oCJY+mQhrdQGCmIpjdDQ9Mk3E0z98W6fk/hefCnmH6jah6a06Eu1PxDRN5OIJII/8CdNWxTF0CYdH2ZvOzndvbO7d87cvXI/sLAzd/bMmS9zZ2fOzNaMMfS4R73TDlSNWIJsA2aAZcAUvJaBaWAgiqfGGM2rboyZNeGYSWyq+VxTHEP6gSvA84HtfgW8CKwFtgugKsglrONp/AxseJ5vANtb2B4p55YHpa73Vkp3XzDGDJewNWyMWUyxN9Utf5k+4LbIOwMcxQ6SZagBHwJjIv8BYL2kzVQ03jKviPR14BjlxSB59lhiy2W0DZupaAginXwH/3iRhw3ghMg7HMDuJjQEeU6kzwe0LW3tDGgb0BHkIZH+TaRHsGPK6yVs/yrSD5ew0ZK+0AaxA6CLO3YMAp8m90eAG8AHBWzLcUjW1Tax1zJDIr0rcv1eYgvyOXA1uf8XeC9y/V40/jKtMMA+7F/nD8K8fYISW5AmcnCsDL14iKAniKAniMC3uOvDrk1GsTPQB3PYfFakv83pyy/ABPC9p5x0OI/9f4AlYB44S6sFYcElvDYLLfxpXiE4nmU/rYf0A5+QHdzRZBV/7DRUvOIS8DIi8ibHkDo27NcJMQBejVjXfuAyUgPRZdICwteMMRPGmEFjTC1Hl9a+XFZylK8lvk8aY1ZT2jftlncf3JZS+CNjTKMCIrQjiHs1kjZJBppl3O7ytuhSi9iwX+Wm122wAYwD34j8u213BTkqCk0QbgCrEneA10TeePPGfcuoxxoC4fr5HfB0ADuQtDdrpvpjyUq6iZ/SMrMEkdsI/0dupWX21jICDUGGsG+oO0qXKhoBojnu34roGjR6yBMKNrMIPvjHCCFqzWWWsHOloMQQpKsG7q5yNgZZgmyJ6kVnSG1jliAxB8ZOkdpGV5AV8duwni8dZ49ILzdvXEHkpvMc1V3gtUMd2zaXe213gicDgQJEK8JGpwNKMkB0Jm+A6BowK5Qbw+7BTgKP0509pob1fRLbxiPi9+kk3xZ24iFgu9MXwO7ADrXiIHAhYH1F+BI7Vt4VIWsb4mNsVDoEPkFWga2B6irCReAQnm0IkgIjwHF9nwD4PVI9LlPAAVJOQ+fZyhzFnvbbCTyKf7q/Q9bhKT8EvA885SmXZd+3wFsHbmJDEvPAOVpsZWoc3F1hc+NCD8ShYqqp9NYygp4ggp4ggqoK0sBOpqJTRUEeA/7GflNzlciz4yoK8iZ2cgjwArA3ZuVVFORrkfYdsQqKRkw1bc+0yGTnNPAI8BJwks1nWludow+ChiB/ifQg9kBdEU4ll0QOtH8WtOtF4y+zJNKHAtqWthYD2gZ0BJkX6Vnsa7RdGsC7nrraJuZHiOOU35utYz9ClMGdrvgIcR14Q+SNAQvcH9zNw57kWSnGFIHFAN0PmT8jO8j0A/4vs/uBJzN+u4iNZwRH+1P3y4QNR4IN++1H6VN3zYnZGjZeORPQ5nRiU0UM0O0hLgPYo4/jwDMFn13G7pucxImOaxFLkK6himuZjvIfXh8rONaiTIMAAAAASUVORK5CYII=";

function PythonIcon({ size = 18 }: IconProps) {

  return (

    <span

      aria-hidden="true"

      style={{

        display: "inline-block",

        width: size,

        height: size,

        flexShrink: 0,

        backgroundColor: "currentColor",

        WebkitMaskImage: `url("${PYTHON_LOGO}")`,

        maskImage: `url("${PYTHON_LOGO}")`,

        WebkitMaskRepeat: "no-repeat",

        maskRepeat: "no-repeat",

        WebkitMaskPosition: "center",

        maskPosition: "center",

        WebkitMaskSize: "contain",

        maskSize: "contain",

      }}

    />

  );

}

const workspaceItems: NavItem[] = [

  {

    label: "Overview",

    icon: LayoutDashboard,

    section: "overview",

  },

  {

    label: "Data Explorer",

    icon: Table2,

    section: "explorer",

  },

  {

    label: "SQL Editor",

    icon: SquareTerminal,

    section: "sql-editor",

  },

  {

    label: "Python Editor",

    icon: PythonIcon,

    section: "python-editor",

  },

  {

    label: "Datasets",

    icon: Folder,

    count: 0,

  },

  {

    label: "Notebooks",

    icon: FileCode2,

    section: "notebooks",

    count: 0,

  },

];

const analyticsGroups: {

  label: string;

  items: NavItem[];

}[] = [

  {

    label: "Statistics",

    items: [

      {

        label: "Statistics",

        icon: BarChart3,

        section: "statistics",

      },

    ],

  },

  {

    label: "EDA",

    items: [

      {
        label: "EDA Workspace",
        icon: ChartNoAxesCombined,
        section: "eda-workspace",
      },
      {
        label: "EDA Dashboard",
        icon: FlaskConical,
        section: "eda",
      },

    ],

  },

  {

    label: "Data Quality",

    items: [

      {

        label: "Data Quality Dashboard",

        icon: ShieldCheck,

        section: "data-quality",

      },

    ],

  },

  {

    label: "Machine Learning",

    items: [

      {

        label: "Machine Learning",

        icon: Brain,

        section: "machine-learning",

      },

      {

        label: "ML Dashboard",

        icon: ChartNoAxesCombined,

        section: "machine-learning-dashboard",

      },

    ],

  },

  {

    label: "Deep Learning",

    items: [

      {

        label: "Deep Learning",

        icon: Network,

        section: "deep-learning",

      },

      {

        label: "DL Dashboard",

        icon: GitBranch,

        section: "deep-learning-dashboard",

      },

    ],

  },

  {

    label: "AI Evaluation",

    items: [

      {

        label: "AI Evaluation",

        icon: ScanSearch,

        section: "ai-evaluation",

      },

      {

        label: "Evaluation Dashboard",

        icon: ClipboardCheck,

        section: "ai-evaluation-dashboard",

      },

    ],

  },

];

function TerminalSeparator() {

  return (

    <div

      aria-hidden="true"

      style={{

        width: "100%",

        height: "1px",

        background:

          "var(--dock-border, rgba(255,255,255,0.16))",

        flexShrink: 0,

      }}

    />

  );

}

export default function DockSidebar({

  activeSection,

  collapsed,

  onToggleCollapsed,

  onNavigate,

  mobileOpen,

  onCloseMobile,

  datasetsCount = 0,

  notebooksCount = 0,

  accountName = "Personal account",

  accountInitials = "H",

}: DockSidebarProps) {

  const [soonMessage, setSoonMessage] = useState("");

  useEffect(() => {

    if (!soonMessage) return;

    const timeout = window.setTimeout(

      () => setSoonMessage(""),

      1800,

    );

    return () => window.clearTimeout(timeout);

  }, [soonMessage]);

  useEffect(() => {

    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {

      if (event.key === "Escape") {

        onCloseMobile();

      }

    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {

      window.removeEventListener("keydown", handleKeyDown);

    };

  }, [mobileOpen, onCloseMobile]);

  function renderItem(item: NavItem) {

    const Icon = item.icon;

    const isActive = item.section === activeSection;

    const count =

      item.label === "Datasets"

        ? datasetsCount

        : item.label === "Notebooks"

          ? notebooksCount

          : item.count;

    if (item.soon) {

      return (

        <button

          key={item.label}

          type="button"

          className={`${styles.navItem} ${styles.soonItem}`}

          title={

            collapsed

              ? `${item.label} — Coming soon`

              : undefined

          }

          aria-label={`${item.label}, coming soon`}

          onClick={() =>

            setSoonMessage(`${item.label}: Coming soon`)

          }

        >

          <Icon

            size={18}

            strokeWidth={1.8}

            aria-hidden={true}

          />

          {!collapsed && (

            <>

              <span className={styles.navLabel}>

                {item.label}

              </span>

              <span className={styles.soonPill}>

                Soon

              </span>

            </>

          )}

        </button>

      );

    }

    if (!item.section) {

      return (

        <button

          key={item.label}

          type="button"

          className={styles.navItem}

          title={collapsed ? item.label : undefined}

          onClick={() =>

            setSoonMessage(

              item.label === "Datasets"

                ? "Datasets list is not connected yet"

                : "Documentation is not connected yet",

            )

          }

        >

          <Icon

            size={18}

            strokeWidth={1.8}

            aria-hidden={true}

          />

          {!collapsed && (

            <>

              <span className={styles.navLabel}>

                {item.label}

              </span>

              {item.label === "Datasets" && (

                <span className={styles.navCount}>

                  {datasetsCount}

                </span>

              )}

            </>

          )}

        </button>

      );

    }

    return (

      <button

        key={item.label}

        type="button"

        className={`${styles.navItem} ${

          isActive ? styles.navItemActive : ""

        }`}

        title={collapsed ? item.label : undefined}

        aria-current={isActive ? "page" : undefined}

        onClick={() => {

          onNavigate(item.section!);

          onCloseMobile();

        }}

      >

        <Icon

          size={18}

          strokeWidth={1.8}

          aria-hidden={true}

        />

        {!collapsed && (

          <>

            <span className={styles.navLabel}>

              {item.label}

            </span>

            {typeof count === "number" && (

              <span className={styles.navCount}>

                {count}

              </span>

            )}

          </>

        )}

      </button>

    );

  }

  return (

    <>

      {mobileOpen && (

        <button

          type="button"

          className={styles.mobileBackdrop}

          aria-label="Close navigation"

          onClick={onCloseMobile}

        />

      )}

      <aside

        className={`${styles.sidebar} ${

          collapsed ? styles.collapsed : ""

        } ${mobileOpen ? styles.mobileOpen : ""}`}

        aria-label="Dock navigation"

      >

        <div className={styles.sidebarHeader}>

          <button

            type="button"

            className={styles.collapseButton}

            onClick={onToggleCollapsed}

            aria-label={

              collapsed

                ? "Expand sidebar"

                : "Collapse sidebar"

            }

            title={

              collapsed

                ? "Expand sidebar"

                : "Collapse sidebar"

            }

          >

            {collapsed ? (

              <PanelLeftOpen size={18} />

            ) : (

              <PanelLeftClose size={18} />

            )}

          </button>

          <button

            type="button"

            className={styles.mobileClose}

            onClick={onCloseMobile}

            aria-label="Close navigation"

          >

            <X size={18} />

          </button>

        </div>

        <nav className={styles.navigation}>

          <div className={styles.navGroup}>

            {!collapsed && (

              <div className={styles.groupLabel}>

                WORKSPACE

              </div>

            )}

            {workspaceItems.map(renderItem)}

          </div>

          <div className={styles.navGroup}>

            {!collapsed && (

              <div className={styles.groupLabel}>

                ANALYTICS

              </div>

            )}

            {analyticsGroups.map((group) => (

              <div

                className={styles.navGroup}

                key={group.label}

              >

                {!collapsed && (

                  <div

                    style={{

                      display: "flex",

                      flexDirection: "column",

                      gap: "5px",

                      width: "100%",

                      padding: "10px 0 5px",

                    }}

                  >

                    <TerminalSeparator />

                    <div

                      className={styles.groupLabel}

                      style={{

                        padding: 0,

                        margin: 0,

                        border: "none",

                        lineHeight: 1.4,

                      }}

                    >

                      {group.label}

                    </div>

                    <TerminalSeparator />

                  </div>

                )}

                {group.items.map(renderItem)}

              </div>

            ))}

          </div>

        </nav>

        <div className={styles.bottomGroup}>

          {renderItem({

            label: "Documentation",

            icon: BookOpen,

          })}

          {renderItem({

            label: "Settings",

            icon: Settings,

            section: "settings",

          })}

        </div>

        <div

          className={styles.accountRow}

          title={accountName}

        >

          <span className={styles.accountAvatar}>

            {accountInitials.slice(0, 2).toUpperCase()}

          </span>

          {!collapsed && (

            <>

              <span className={styles.accountName}>

                {accountName}

              </span>

              <span

                className={styles.accountMenu}

                aria-hidden="true"

              >

                ···

              </span>

            </>

          )}

        </div>

        {soonMessage && (

          <div

            role="status"

            className={styles.toast}

          >

            {soonMessage}

          </div>

        )}

      </aside>

    </>

  );

}
