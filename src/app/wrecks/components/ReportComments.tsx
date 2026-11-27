
"use client";

import {
  AlertCircle,
  MessageSquare,
  RefreshCw,
  Send,
  Trash2,
  UserRound,
} from "lucide-react";

import ReactMarkdown from "react-markdown";

import {
  useCallback,
  useEffect,
  useState,
  type FormEvent,
} from "react";

import { supabase } from "@/lib/supabase";

import { useWrecksComments } from "../hooks/useWrecksComments";
import { WRECKS_LIMITS } from "../constants/wrecks.constants";

import type { CreateWrecksCommentInput } from "../types/wrecks.types";

import { MarkdownCodeBlock } from "./MarkdownCodeBlock";

import styles from "../styles/wrecks.module.css";

interface ReportCommentsProps {
  reportId: string;
  onCommentsChanged?: () => void | Promise<void>;
}

function formatCommentDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Unknown date";
  }

  return new Intl.DateTimeFormat(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function getInitials(authorId: string): string {
  return authorId
    .replace(/-/g, "")
    .slice(0, 2)
    .toUpperCase();
}

export function ReportComments({
  reportId,
  onCommentsChanged,
}: ReportCommentsProps) {
  const [content, setContent] = useState("");
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [actionError, setActionError] = useState<string | null>(null);

  const {
    comments,
    loading,
    submitting,
    deletingId,
    error,
    refresh,
    addComment,
    deleteComment,
  } = useWrecksComments(reportId);

  useEffect(() => {
    let active = true;

    const loadCurrentUser = async () => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (active) {
          setCurrentUserId(user?.id ?? null);
        }
      } catch {
        if (active) {
          setCurrentUserId(null);
        }
      } finally {
        if (active) {
          setAuthLoading(false);
        }
      }
    };

    void loadCurrentUser();

    return () => {
      active = false;
    };
  }, []);

  const handleRefresh = useCallback(async () => {
    setActionError(null);

    try {
      await refresh();

      try {
        await onCommentsChanged?.();
      } catch {
        setActionError(
          "Comments were refreshed, but report details could not be updated."
        );
      }
    } catch (err) {
      setActionError(
        err instanceof Error
          ? err.message
          : "Unable to refresh comments."
      );
    }
  }, [refresh, onCommentsChanged]);

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      const cleanContent = content.trim();

      if (!cleanContent || submitting) {
        return;
      }

      if (cleanContent.length > WRECKS_LIMITS.commentMax) {
        setActionError(
          `Comments cannot exceed ${WRECKS_LIMITS.commentMax} characters.`
        );
        return;
      }

      setActionError(null);

      const input: CreateWrecksCommentInput = {
        report_id: reportId,
        content: cleanContent,
      };

      // First, perform the actual comment operation.
      try {
        await addComment(input);
        setContent("");
      } catch (err) {
        setActionError(
          err instanceof Error
            ? err.message
            : "Unable to post your comment."
        );
        return;
      }

      // The comment is already saved at this point.
      // A parent refresh failure must not make it appear unsuccessful.
      try {
        await onCommentsChanged?.();
      } catch {
        setActionError(
          "Your comment was posted successfully, but report details could not be refreshed."
        );
      }
    },
    [addComment, content, reportId, submitting, onCommentsChanged]
  );

  const handleDelete = useCallback(
    async (commentId: string) => {
      setActionError(null);

      // First, perform the actual deletion.
      try {
        await deleteComment(commentId);
      } catch (err) {
        setActionError(
          err instanceof Error
            ? err.message
            : "Unable to delete this comment."
        );
        return;
      }

      // The deletion has succeeded.
      // Keep its success separate from a parent refresh failure.
      try {
        await onCommentsChanged?.();
      } catch {
        setActionError(
          "Your comment was deleted successfully, but report details could not be refreshed."
        );
      }
    },
    [deleteComment, onCommentsChanged]
  );

  return (
    <section className={styles.commentsSection}>
      <div className={styles.commentsHeader}>
        <div className={styles.commentsHeading}>
          <MessageSquare size={16} />

          <h3>Discussion</h3>

          <span className={styles.commentsCount}>
            {comments.length}
          </span>
        </div>

        <button
          type="button"
          className={styles.iconButton}
          onClick={() => void handleRefresh()}
          disabled={loading}
          aria-label="Refresh comments"
          title="Refresh comments"
        >
          <RefreshCw
            size={14}
            className={loading ? styles.spinning : undefined}
          />
        </button>
      </div>

      <form
        className={styles.commentComposer}
        onSubmit={handleSubmit}
      >
        <div className={styles.commentComposerAvatar}>
          <UserRound size={16} />
        </div>

        <div className={styles.commentComposerBody}>
          <textarea
            className={styles.commentInput}
            value={content}
            onChange={(event) => {
              setContent(event.target.value);
              setActionError(null);
            }}
            placeholder={
              authLoading
                ? "Checking your account..."
                : currentUserId
                  ? "Write a comment..."
                  : "Sign in to join the discussion."
            }
            rows={3}
            maxLength={WRECKS_LIMITS.commentMax}
            disabled={!currentUserId || authLoading || submitting}
            aria-label="Write a comment"
          />

          <div className={styles.commentComposerFooter}>
            <span className={styles.commentCharacterCount}>
              {content.length}/{WRECKS_LIMITS.commentMax}
            </span>

            <button
              type="submit"
              className={styles.commentSubmitButton}
              disabled={
                !currentUserId ||
                authLoading ||
                submitting ||
                !content.trim()
              }
            >
              {submitting ? (
                <>
                  <span className={styles.buttonSpinner} />
                  Posting...
                </>
              ) : (
                <>
                  <Send size={14} />
                  Post comment
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {(error || actionError) && (
        <div className={styles.inlineError} role="alert">
          <AlertCircle size={15} />
          <span>{actionError || error}</span>
        </div>
      )}

      <div className={styles.commentsList}>
        {loading ? (
          <div className={styles.commentsLoading}>
            <RefreshCw size={15} className={styles.spinning} />
            <span>Loading discussion...</span>
          </div>
        ) : comments.length > 0 ? (
          comments.map((comment) => {
            const isOwnComment =
              currentUserId === comment.author_id;

            return (
              <article
                key={comment.id}
                className={styles.commentItem}
              >
                <div className={styles.commentAvatar}>
                  {getInitials(comment.author_id)}
                </div>

                <div className={styles.commentContent}>
                  <div className={styles.commentMeta}>
                    <span className={styles.commentAuthor}>
                      {isOwnComment ? "You" : "Community member"}
                    </span>

                    <span className={styles.commentDate}>
                      {formatCommentDate(comment.created_at)}
                    </span>
                  </div>

                  <div className={styles.commentText}>
                    <ReactMarkdown
                      components={{
                        pre({ children }) {
                          return <>{children}</>;
                        },

                        code({ className, children, ...props }) {
                          const languageMatch =
                            /language-([\w+-]+)/.exec(className || "");

                          const isCodeBlock =
                            Boolean(languageMatch) ||
                            String(children).endsWith("\n");

                          if (isCodeBlock) {
                            return (
                              <MarkdownCodeBlock
                                language={languageMatch?.[1]}
                              >
                                {children}
                              </MarkdownCodeBlock>
                            );
                          }

                          return (
                            <code {...props}>
                              {children}
                            </code>
                          );
                        },
                      }}
                    >
                      {comment.content}
                    </ReactMarkdown>
                  </div>

                  {isOwnComment && (
                    <button
                      type="button"
                      className={styles.deleteCommentButton}
                      onClick={() => void handleDelete(comment.id)}
                      disabled={deletingId === comment.id}
                      aria-label="Delete your comment"
                    >
                      {deletingId === comment.id ? (
                        <span className={styles.buttonSpinner} />
                      ) : (
                        <Trash2 size={13} />
                      )}

                      <span>
                        {deletingId === comment.id
                          ? "Deleting..."
                          : "Delete"}
                      </span>
                    </button>
                  )}
                </div>
              </article>
            );
          })
        ) : (
          <div className={styles.commentsEmpty}>
            <MessageSquare size={19} />

            <p>No comments yet.</p>

            <span>
              Start the discussion by sharing your thoughts.
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
