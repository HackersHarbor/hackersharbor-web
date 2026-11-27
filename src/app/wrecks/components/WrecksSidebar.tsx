
"use client";

import {
  LayoutDashboard,
  Inbox,
  UserRound,
  Rocket,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import type { WrecksSection } from "./WrecksStudio";

import styles from "../styles/wrecks.module.css";

interface WrecksSidebarProps {
  activeSection: WrecksSection;
  onSectionChange: (section: WrecksSection) => void;
  isAdmin?: boolean;
}

interface NavigationItem {
  id: WrecksSection;
  label: string;
  icon: LucideIcon;
}

const USER_NAVIGATION: NavigationItem[] = [
  {
    id: "my-reports",
    label: "My Reports",
    icon: UserRound,
  },
  {
    id: "releases",
    label: "Release Notes",
    icon: Rocket,
  },
];

const ADMIN_NAVIGATION: NavigationItem[] = [
  {
    id: "overview",
    label: "Overview",
    icon: LayoutDashboard,
  },
  {
    id: "all-reports",
    label: "All Reports",
    icon: Inbox,
  },
  ...USER_NAVIGATION,
];

export function WrecksSidebar({
  activeSection,
  onSectionChange,
  isAdmin = false,
}: WrecksSidebarProps) {
  const navigationItems = isAdmin
    ? ADMIN_NAVIGATION
    : USER_NAVIGATION;

  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebarContent}>
        <nav
          className={styles.sidebarNavigation}
          aria-label="Wrecks navigation"
        >
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.id}
                type="button"
                className={[
                  styles.sidebarNavItem,
                  isActive ? styles.sidebarNavItemActive : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => onSectionChange(item.id)}
                aria-current={isActive ? "page" : undefined}
              >
                <span className={styles.sidebarNavIcon}>
                  <Icon size={17} strokeWidth={1.8} />
                </span>

                <span className={styles.sidebarNavText}>
                  <span className={styles.sidebarNavLabel}>
                    {item.label}
                  </span>
                </span>

                {isActive && (
                  <span
                    className={styles.sidebarActiveIndicator}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
