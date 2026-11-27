
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { WrecksVoteService } from "../services/WrecksVoteService";

interface UseWrecksVotesReturn {
  voteCount: number;
  hasVoted: boolean;
  voteState: {
    voteCount: number;
    hasVoted: boolean;
  };
  loading: boolean;
  voting: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  toggleVote: () => Promise<void>;
}

export function useWrecksVotes(
  reportId: string | null
): UseWrecksVotesReturn {
  const [voteCount, setVoteCount] = useState(0);
  const [hasVoted, setHasVoted] = useState(false);
  const [loading, setLoading] = useState(Boolean(reportId));
  const [voting, setVoting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const activeReportId = useRef<string | null>(reportId);

  const loadRequestId = useRef(0);
  const voteRequestId = useRef(0);
  const mutationVersion = useRef(0);

  const requestInProgress = useRef(false);

  const loadVoteState = useCallback(async (): Promise<void> => {
    const targetReportId = reportId;

    if (!targetReportId) {
      setVoteCount(0);
      setHasVoted(false);
      setLoading(false);
      setError(null);
      return;
    }

    // Do not let a refresh race with an active vote operation.
    if (requestInProgress.current) {
      return;
    }

    const requestId = ++loadRequestId.current;
    const currentMutationVersion = mutationVersion.current;

    const isCurrentRequest = () =>
      activeReportId.current === targetReportId &&
      loadRequestId.current === requestId &&
      mutationVersion.current === currentMutationVersion &&
      !requestInProgress.current;

    setLoading(true);
    setError(null);

    try {
      const result =
        await WrecksVoteService.getVoteState(targetReportId);

      if (isCurrentRequest()) {
        setVoteCount(result.voteCount);
        setHasVoted(result.hasVoted);
      }
    } catch (err) {
      if (isCurrentRequest()) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load vote information."
        );
      }
    } finally {
      if (
        activeReportId.current === targetReportId &&
        loadRequestId.current === requestId
      ) {
        setLoading(false);
      }
    }
  }, [reportId]);

  useEffect(() => {
    activeReportId.current = reportId;

    // Invalidate requests belonging to the previous report.
    loadRequestId.current += 1;
    voteRequestId.current += 1;
    mutationVersion.current += 1;

    requestInProgress.current = false;

    setVoteCount(0);
    setHasVoted(false);
    setLoading(Boolean(reportId));
    setVoting(false);
    setError(null);

    void loadVoteState();

    return () => {
      if (activeReportId.current === reportId) {
        activeReportId.current = null;

        loadRequestId.current += 1;
        voteRequestId.current += 1;
        mutationVersion.current += 1;

        requestInProgress.current = false;
      }
    };
  }, [reportId, loadVoteState]);

  const refresh = useCallback(async (): Promise<void> => {
    await loadVoteState();
  }, [loadVoteState]);

  const toggleVote = useCallback(async (): Promise<void> => {
    const targetReportId = reportId;

    if (!targetReportId) {
      setError("Select a report before voting.");
      return;
    }

    if (requestInProgress.current) {
      return;
    }

    const requestId = ++voteRequestId.current;

    requestInProgress.current = true;
    setVoting(true);
    setError(null);

    // Invalidate any earlier vote-count refresh.
    loadRequestId.current += 1;

    const isCurrentRequest = () =>
      activeReportId.current === targetReportId &&
      voteRequestId.current === requestId;

    try {
      const result =
        await WrecksVoteService.toggleVote(targetReportId);

      if (isCurrentRequest()) {
        // Invalidate any refresh started while the vote was processing.
        mutationVersion.current += 1;
        loadRequestId.current += 1;

        setVoteCount(result.voteCount);
        setHasVoted(result.hasVoted);
      }
    } catch (err) {
      if (isCurrentRequest()) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to update your vote."
        );
      }

      throw err;
    } finally {
      if (voteRequestId.current === requestId) {
        requestInProgress.current = false;

        if (isCurrentRequest()) {
          setVoting(false);
        }
      }
    }
  }, [reportId]);

  return {
    voteCount,
    hasVoted,
    voteState: {
      voteCount,
      hasVoted,
    },
    loading,
    voting,
    error,
    refresh,
    toggleVote,
  };
}
