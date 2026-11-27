"use client";

import { useEffect, useRef } from "react";

interface ArticleViewTrackerProps {
  slug: string;
}

export default function ArticleViewTracker({
  slug,
}: ArticleViewTrackerProps) {
  const hasTrackedView = useRef(false);

  useEffect(() => {
    if (!slug || hasTrackedView.current) {
      return;
    }

    hasTrackedView.current = true;

    const recordArticleView = async () => {
      try {
        const response = await fetch("/api/blog/views", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ slug }),
          keepalive: true,
        });

        if (!response.ok) {
          const result = await response.json().catch(() => null);

          console.error(
            "Unable to record article view:",
            result?.error ?? response.statusText
          );
        }
      } catch (error) {
        console.error("Article view tracking failed:", error);
      }
    };

    void recordArticleView();
  }, [slug]);

  return null;
}