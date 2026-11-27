
import type { ReactNode } from "react";
import BlogThemeProvider from "@/components/blog/BlogThemeProvider";

interface BlogLayoutProps {
  children: ReactNode;
}

export default function BlogLayout({
  children,
}: BlogLayoutProps) {
  return (
    <BlogThemeProvider>
      {children}
    </BlogThemeProvider>
  );
}
