
"use client";

import { useCallback, useEffect, useState } from "react";
import { ThumbsUp } from "lucide-react";

import { supabase } from "@/lib/supabase";
import styles from "./article-upvote-button.module.css";

interface ArticleUpvoteButtonProps {
  articleId: string;
}

export default function ArticleUpvoteButton({
  articleId,
}: ArticleUpvoteButtonProps) {
  const [upvoteCount, setUpvoteCount] = useState(0);
  const [hasUpvoted, setHasUpvoted] = useState(false);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [message, setMessage] = useState("");

  const loadUpvoteStatus = useCallback(async () => {
    setIsLoading(true);

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;

      setIsSignedIn(Boolean(user));

      const { count, error: countError } = await supabase
        .from("journal_article_reactions")
        .select("id", { count: "exact", head: true })
        .eq("article_id", articleId)
        .eq("reaction_type", "upvote");

      if (countError) throw countError;

      setUpvoteCount(count ?? 0);

      if (user) {
        const { data, error } = await supabase
          .from("journal_article_reactions")
          .select("id")
          .eq("article_id", articleId)
          .eq("user_id", user.id)
          .eq("reaction_type", "upvote")
          .maybeSingle();

        if (error) throw error;

        setHasUpvoted(Boolean(data));
      } else {
        setHasUpvoted(false);
      }
    } catch (error) {
      console.error("Upvote status loading error:", error);
      setMessage("Unable to load upvote information.");
    } finally {
      setIsLoading(false);
    }
  }, [articleId]);

  useEffect(() => {
    let active = true;

    const initialize = async () => {
      await loadUpvoteStatus();
    };

    void initialize();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;

      setIsSignedIn(Boolean(session?.user));

      if (!session?.user) {
        setHasUpvoted(false);
      } else {
        // Refresh after authentication changes.
        void loadUpvoteStatus();
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [loadUpvoteStatus]);

  const handleUpvote = async () => {
    if (isLoading || isProcessing) return;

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
        setMessage("Sign in to upvote this article.");
        return;
      }

      setIsSignedIn(true);

      if (hasUpvoted) {
        const { error } = await supabase
          .from("journal_article_reactions")
          .delete()
          .eq("article_id", articleId)
          .eq("user_id", user.id)
          .eq("reaction_type", "upvote");

        if (error) throw error;

        setHasUpvoted(false);
        setUpvoteCount((current) => Math.max(0, current - 1));
        setMessage("Your upvote has been removed.");
      } else {
        const { error } = await supabase
          .from("journal_article_reactions")
          .insert({
            article_id: articleId,
            user_id: user.id,
            reaction_type: "upvote",
          });

        if (error) {
          // Another request may already have created this user's upvote.
          if (error.code === "23505") {
            await loadUpvoteStatus();
            return;
          }

          throw error;
        }

        setHasUpvoted(true);
        setUpvoteCount((current) => current + 1);
        setMessage("Thanks for upvoting this article.");
      }
    } catch (error) {
      console.error("Article upvote error:", error);
      setMessage("Unable to update your upvote. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className={styles.upvoteWrapper}>
      <button
        type="button"
        className={`${styles.upvoteButton} ${
          hasUpvoted ? styles.upvoted : ""
        }`}
        onClick={handleUpvote}
        disabled={isLoading || isProcessing}
        aria-label={
          hasUpvoted
            ? `Remove your upvote. ${upvoteCount} total upvotes`
            : `Upvote this article. ${upvoteCount} total upvotes`
        }
        aria-pressed={hasUpvoted}
        aria-busy={isLoading || isProcessing}
        title={
          !isSignedIn
            ? "Sign in to upvote"
            : hasUpvoted
              ? "Remove upvote"
              : "Upvote this article"
        }
      >
        <ThumbsUp
          size={17}
          strokeWidth={1.9}
          fill={hasUpvoted ? "currentColor" : "none"}
          aria-hidden="true"
        />

        <span>
          {isProcessing
            ? "Updating..."
            : hasUpvoted
              ? "Upvoted"
              : "Upvote"}
        </span>

        <span className={styles.upvoteCount} aria-label={`${upvoteCount} upvotes`}>
          {upvoteCount}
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
