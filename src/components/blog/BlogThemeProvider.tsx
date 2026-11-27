
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type BlogTheme = "light" | "dark";

interface BlogThemeContextValue {
  theme: BlogTheme;
  setTheme: (theme: BlogTheme) => void;
  toggleTheme: () => void;
}

const BlogThemeContext =
  createContext<BlogThemeContextValue | undefined>(undefined);

const STORAGE_KEY = "hackersharbor-blog-theme";

interface BlogThemeProviderProps {
  children: ReactNode;
}

export default function BlogThemeProvider({
  children,
}: BlogThemeProviderProps) {
  const [theme, setThemeState] = useState<BlogTheme>("light");
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(STORAGE_KEY);

      if (savedTheme === "dark" || savedTheme === "light") {
        setThemeState(savedTheme);
        document.documentElement.setAttribute(
          "data-theme",
          savedTheme
        );
      } else {
        document.documentElement.setAttribute(
          "data-theme",
          "light"
        );
      }
    } catch {
      document.documentElement.setAttribute(
        "data-theme",
        "light"
      );
    }

    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (!isInitialized) return;

    document.documentElement.setAttribute("data-theme", theme);

    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // The theme still works for the current session.
    }
  }, [theme, isInitialized]);

  const setTheme = useCallback((nextTheme: BlogTheme) => {
    setThemeState(nextTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((currentTheme) =>
      currentTheme === "light" ? "dark" : "light"
    );
  }, []);

  return (
    <BlogThemeContext.Provider
      value={{ theme, setTheme, toggleTheme }}
    >
      {children}
    </BlogThemeContext.Provider>
  );
}

export function useBlogTheme() {
  const context = useContext(BlogThemeContext);

  if (!context) {
    throw new Error(
      "useBlogTheme must be used inside BlogThemeProvider."
    );
  }

  return context;
}
