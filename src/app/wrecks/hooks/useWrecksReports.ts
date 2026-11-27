
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import type {
  Dispatch,
  SetStateAction,
} from "react";

import { WrecksReportService } from "../services/WrecksReportService";

import type {
  CreateWrecksReportInput,
  WrecksReportFilters,
  WrecksReportWithStats,
} from "../types/wrecks.types";

interface UseWrecksReportsOptions {
  filters?: WrecksReportFilters;
  mineOnly?: boolean;
  enabled?: boolean;
}

interface UseWrecksReportsReturn {
  reports: WrecksReportWithStats[];
  loading: boolean;
  refreshing: boolean;
  submitting: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  createReport: (
    input: CreateWrecksReportInput
  ) => Promise<WrecksReportWithStats>;
  setReports: Dispatch<
    SetStateAction<WrecksReportWithStats[]>
  >;
}

export function useWrecksReports(
  options: UseWrecksReportsOptions = {}
): UseWrecksReportsReturn {
  const {
    filters = {},
    mineOnly = false,
    enabled = true,
  } = options;

  const [reports, setReports] =
    useState<WrecksReportWithStats[]>([]);

  const [loading, setLoading] = useState(enabled);
  const [refreshing, setRefreshing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const requestId = useRef(0);
  const isCreatingReport = useRef(false);

  const {
    status,
    category,
    severity,
    search,
    sortBy,
  } = filters;

  const loadReports = useCallback(
    async (isRefresh = false): Promise<void> => {
      if (!enabled) {
        setLoading(false);
        setRefreshing(false);
        return;
      }

      const currentRequest = ++requestId.current;

      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
        setRefreshing(false);
      }

      setError(null);

      try {
        const activeFilters: WrecksReportFilters = {
          status,
          category,
          severity,
          search,
          sortBy,
        };

        const result = mineOnly
          ? await WrecksReportService.getMyReports(activeFilters)
          : await WrecksReportService.getReports(activeFilters);

        if (currentRequest !== requestId.current) {
          return;
        }

        setReports(result);
      } catch (err) {
        if (currentRequest !== requestId.current) {
          return;
        }

        setError(
          err instanceof Error
            ? err.message
            : "Unable to load reports."
        );
      } finally {
        if (currentRequest === requestId.current) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    },
    [
      enabled,
      mineOnly,
      status,
      category,
      severity,
      search,
      sortBy,
    ]
  );

  // Always keep the latest filter-aware loader available.
  // This prevents async operations from refreshing with stale filters.
  const loadReportsRef = useRef(loadReports);

  useEffect(() => {
    loadReportsRef.current = loadReports;
  }, [loadReports]);

  useEffect(() => {
    void loadReports();

    return () => {
      requestId.current += 1;
    };
  }, [loadReports]);

  const refresh = useCallback(async (): Promise<void> => {
    await loadReportsRef.current(true);
  }, []);

  const createReport = useCallback(
    async (
      input: CreateWrecksReportInput
    ): Promise<WrecksReportWithStats> => {
      // Prevent multiple report submissions from overlapping.
      if (isCreatingReport.current) {
        throw new Error(
          "A report is already being submitted. Please wait."
        );
      }

      isCreatingReport.current = true;
      setSubmitting(true);
      setError(null);

      try {
        const created =
          await WrecksReportService.createReport(input);

        const newReport: WrecksReportWithStats = {
          ...created,
          vote_count: 0,
          comment_count: 0,
          has_voted: false,
        };

        // Use the latest filters when refreshing after creation.
        await loadReportsRef.current(true);

        return newReport;
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "Unable to create report.";

        setError(message);
        throw new Error(message);
      } finally {
        isCreatingReport.current = false;
        setSubmitting(false);
      }
    },
    []
  );

  return {
    reports,
    loading,
    refreshing,
    submitting,
    error,
    refresh,
    createReport,
    setReports,
  };
}
