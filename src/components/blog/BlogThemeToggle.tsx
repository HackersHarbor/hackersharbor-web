
"use client";

import { Moon, Sun } from "lucide-react";
import { useBlogTheme } from "./BlogThemeProvider";
import styles from "./blog-components.module.css";

export default function BlogThemeToggle() {
  const { theme, toggleTheme } = useBlogTheme();

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className={styles.themeToggle}
      onClick={toggleTheme}
      aria-label={
        isDark ? "Switch to light mode" : "Switch to dark mode"
      }
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? (
        <Sun size={18} aria-hidden="true" />
      ) : (
        <Moon size={18} aria-hidden="true" />
      )}
    </button>
  );
}
