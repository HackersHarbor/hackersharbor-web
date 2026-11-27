
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { WrecksCommentService } from "../services/WrecksCommentService";

import type {
  CreateWrecksCommentInput,
  WrecksComment,
} from "../types/wrecks.types";

interface UseWrecksCommentsReturn {
  comments: WrecksComment[];
  loading: boolean;
  submitting: boolean;
  deletingId: string | null;
  error: string | null;
  refresh: () => Promise<void>;
  addComment: (
    input: CreateWrecksCommentInput
  ) => Promise<WrecksComment>;
  deleteComment: (commentId: string) => Promise<void>;
}

export function useWrecksComments(
  reportId: string | null
): UseWrecksCommentsReturn {
  const [comments, setComments] = useState<WrecksComment[]>([]);
  const [loading, setLoading] = useState(Boolean(reportId));
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Tracks which report is currently active.
  const activeReportId = useRef(reportId);
  const previousReportId = useRef(reportId);

  // Invalidates requests belonging to previous report selections.
  const reportGeneration = useRef(0);
  const loadRequestId = useRef(0);

  // Prevents rapid duplicate submissions and overlapping deletions.
  const submittingRef = useRef(false);
  const submissionRequestId = useRef(0);

  const deletingRef = useRef<string | null>(null);
  const deletionRequestId = useRef(0);

  // Detect report changes immediately, before asynchronous effects run.
  if (previousReportId.current !== reportId) {
    previousReportId.current = reportId;
    activeReportId.current = reportId;

    reportGeneration.current += 1;
    loadRequestId.current += 1;
    submissionRequestId.current += 1;
    deletionRequestId.current += 1;

    submittingRef.current = false;
    deletingRef.current = null;
  }

  const loadComments = useCallback(async (): Promise<void> => {
    const targetReportId = reportId;
    const generation = reportGeneration.current;
    const requestId = ++loadRequestId.current;

    const isCurrentRequest = () =>
      activeReportId.current === targetReportId &&
      reportGeneration.current === generation &&
      loadRequestId.current === requestId;

    if (!targetReportId) {
      if (isCurrentRequest()) {
        setComments([]);
        setLoading(false);
        setError(null);
      }

      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result =
        await WrecksCommentService.getComments(targetReportId);

      if (isCurrentRequest()) {
        setComments(result);
      }
    } catch (err) {
      if (isCurrentRequest()) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load comments."
        );
      }
    } finally {
      if (isCurrentRequest()) {
        setLoading(false);
      }
    }
  }, [reportId]);

  useEffect(() => {
    setComments([]);
    setLoading(Boolean(reportId));
    setSubmitting(false);
    setDeletingId(null);
    setError(null);

    void loadComments();
  }, [reportId, loadComments]);

  const refresh = useCallback(async (): Promise<void> => {
    await loadComments();
  }, [loadComments]);

  const addComment = useCallback(
    async (
      input: CreateWrecksCommentInput
    ): Promise<WrecksComment> => {
      const targetReportId = reportId;

      if (!targetReportId) {
        throw new Error("Select a report before commenting.");
      }

      if (submittingRef.current) {
        throw new Error(
          "A comment is already being submitted. Please wait."
        );
      }

      const generation = reportGeneration.current;
      const requestId = ++submissionRequestId.current;

      const isCurrentRequest = () =>
        activeReportId.current === targetReportId &&
        reportGeneration.current === generation &&
        submissionRequestId.current === requestId;

      submittingRef.current = true;
      setSubmitting(true);
      setError(null);

      try {
        const created = await WrecksCommentService.createComment({
          ...input,
          report_id: targetReportId,
        });

        if (isCurrentRequest()) {
          setComments((current) => {
            // Avoid inserting the same comment twice.
            if (current.some((comment) => comment.id === created.id)) {
              return current;
            }

            return [...current, created];
          });
        }

        return created;
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "Unable to add comment.";

        if (isCurrentRequest()) {
          setError(message);
        }

        throw new Error(message);
      } finally {
        if (submissionRequestId.current === requestId) {
          submittingRef.current = false;

          if (isCurrentRequest()) {
            setSubmitting(false);
          }
        }
      }
    },
    [reportId]
  );

  const deleteComment = useCallback(
    async (commentId: string): Promise<void> => {
      if (!reportId) {
        throw new Error("Select a report before deleting comments.");
      }

      if (!commentId) {
        throw new Error("A comment ID is required.");
      }

      if (deletingRef.current !== null) {
        return;
      }

      const targetReportId = reportId;
      const generation = reportGeneration.current;
      const requestId = ++deletionRequestId.current;

      const isCurrentRequest = () =>
        activeReportId.current === targetReportId &&
        reportGeneration.current === generation &&
        deletionRequestId.current === requestId;

      deletingRef.current = commentId;
      setDeletingId(commentId);
      setError(null);

      try {
        await WrecksCommentService.deleteComment(commentId);

        if (isCurrentRequest()) {
          setComments((current) =>
            current.filter((comment) => comment.id !== commentId)
          );
        }
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "Unable to delete comment.";

        if (isCurrentRequest()) {
          setError(message);
        }

        throw new Error(message);
      } finally {
        if (deletionRequestId.current === requestId) {
          deletingRef.current = null;

          if (isCurrentRequest()) {
            setDeletingId(null);
          }
        }
      }
    },
    [reportId]
  );

  return {
    comments,
    loading,
    submitting,
    deletingId,
    error,
    refresh,
    addComment,
    deleteComment,
  };
}
