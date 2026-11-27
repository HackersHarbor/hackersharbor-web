
"use client";

import { useCallback, useEffect, useState } from "react";
import { Bookmark } from "lucide-react";
import { supabase } from "@/lib/supabase";
import styles from "./article-bookmark-button.module.css";

interface ArticleBookmarkButtonProps {
  articleId: string;
  onBookmarkChange?: (articleId: string, isSaved: boolean) => void;
}

export default function ArticleBookmarkButton({
  articleId,
  onBookmarkChange,
}: ArticleBookmarkButtonProps) {
  const [isSaved, setIsSaved] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [message, setMessage] = useState("");

  const loadBookmarkStatus = useCallback(async () => {
    setIsLoading(true);

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;

      if (!user) {
        setIsSignedIn(false);
        setIsSaved(false);
        onBookmarkChange?.(articleId, false);
        return;
      }

      setIsSignedIn(true);

      const { data, error } = await supabase
        .from("journal_bookmarks")
        .select("id")
        .eq("article_id", articleId)
        .eq("user_id", user.id)
        .maybeSingle();

      if (error) throw error;

      const saved = Boolean(data);
      setIsSaved(saved);
      onBookmarkChange?.(articleId, saved);
    } catch (error) {
      console.error("Bookmark status loading error:", error);
      setMessage("Unable to load bookmark status.");
    } finally {
      setIsLoading(false);
    }
  }, [articleId, onBookmarkChange]);

  useEffect(() => {
    let active = true;

    const load = async () => {
      await loadBookmarkStatus();
    };

    void load();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      if (active) {
        setMessage("");
        void loadBookmarkStatus();
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [loadBookmarkStatus]);

  const handleBookmark = async () => {
    if (isProcessing || isLoading) return;

    setMessage("");
    setIsProcessing(true);

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;

      if (!user) {
        setIsSignedIn(false);
        setMessage("Sign in to save articles.");
        return;
      }

      setIsSignedIn(true);

      if (isSaved) {
        const { error } = await supabase
          .from("journal_bookmarks")
          .delete()
          .eq("article_id", articleId)
          .eq("user_id", user.id);

        if (error) throw error;

        setIsSaved(false);
        onBookmarkChange?.(articleId, false);
        setMessage("Article removed from saved articles.");
      } else {
        const { error } = await supabase
          .from("journal_bookmarks")
          .insert({
            article_id: articleId,
            user_id: user.id,
          });

        if (error) throw error;

        setIsSaved(true);
        onBookmarkChange?.(articleId, true);
        setMessage("Article saved successfully.");
      }
    } catch (error) {
      console.error("Bookmark update error:", error);
      setMessage("Unable to update bookmark. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const buttonLabel = isSaved ? "Remove bookmark" : "Save article";

  return (
    <div className={styles.bookmarkWrapper}>
      <button
        type="button"
        className={`${styles.bookmarkButton} ${isSaved ? styles.saved : ""}`}
        onClick={handleBookmark}
        disabled={isLoading || isProcessing}
        aria-label={
          isLoading ? "Checking bookmark status" : buttonLabel
        }
        aria-pressed={isSaved}
        aria-busy={isLoading || isProcessing}
        title={!isSignedIn ? "Sign in to save this article" : buttonLabel}
      >
        <Bookmark
          size={18}
          strokeWidth={1.8}
          fill={isSaved ? "currentColor" : "none"}
          aria-hidden="true"
        />
        <span>
          {isProcessing ? "Saving..." : isSaved ? "Saved" : "Save"}
        </span>
      </button>

      <span
        className={styles.statusMessage}
        role="status"
        aria-live="polite"
      >
        {message}
      </span>
    </div>
  );
}
