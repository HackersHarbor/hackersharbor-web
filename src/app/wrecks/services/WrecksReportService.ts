
import { supabase } from "@/lib/supabase";

import type {
  CreateWrecksReportInput,
  WrecksDashboardStats,
  WrecksReport,
  WrecksReportFilters,
  WrecksReportWithStats,
} from "../types/wrecks.types";

interface WrecksReportEngagement {
  report_id: string;
  vote_count: number;
  comment_count: number;
  has_voted: boolean;
}

class WrecksReportService {
  private static async getAuthenticatedUser() {
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error) {
      throw new Error(`Authentication failed: ${error.message}`);
    }

    if (!user) {
      throw new Error("You must be logged in to use The Wrecks.");
    }

    return user;
  }

  private static handleError(
    operation: string,
    error: { message: string } | null
  ): never {
    throw new Error(
      `${operation} failed: ${error?.message ?? "Unknown Supabase error"}`
    );
  }

  /**
   * Enrich reports using the database engagement RPC.
   *
   * Vote counts, comment counts and the current user's vote
   * membership are retrieved together in one database request.
   */
  private static async enrichReports(
    reports: WrecksReport[]
  ): Promise<WrecksReportWithStats[]> {
    if (reports.length === 0) {
      return [];
    }

    const reportIds = reports.map((report) => report.id);

    const { data, error } = await supabase.rpc(
      "get_wrecks_report_engagement",
      {
        p_report_ids: reportIds,
      }
    );

    if (error) {
      this.handleError("Loading report engagement statistics", error);
    }

    const engagementRows =
      (data ?? []) as WrecksReportEngagement[];

    const engagementByReportId = new Map(
      engagementRows.map((engagement) => [
        engagement.report_id,
        engagement,
      ])
    );

    return reports.map((report) => {
      const engagement = engagementByReportId.get(report.id);

      return {
        ...report,
        vote_count: Number(engagement?.vote_count ?? 0),
        comment_count: Number(engagement?.comment_count ?? 0),
        has_voted: engagement?.has_voted ?? false,
      };
    });
  }

  static async getReports(
    filters: WrecksReportFilters = {}
  ): Promise<WrecksReportWithStats[]> {
    await this.getAuthenticatedUser();

    let query = supabase
      .from("wrecks_reports")
      .select("*");

    if (filters.status && filters.status !== "All") {
      query = query.eq("status", filters.status);
    }

    if (filters.category && filters.category !== "All") {
      query = query.eq("category", filters.category);
    }

    if (filters.severity && filters.severity !== "All") {
      query = query.eq("severity", filters.severity);
    }

    const search = filters.search?.trim();

    if (search) {
      const safeSearch = search.replace(/[,%()]/g, "");
      const searchPattern = `%${safeSearch}%`;

      query = query.or(
        `title.ilike.${searchPattern},description.ilike.${searchPattern}`
      );
    }

    if (filters.sortBy !== "most-voted") {
      query = query.order("created_at", {
        ascending: filters.sortBy === "oldest",
      });
    } else {
      query = query.order("created_at", {
        ascending: false,
      });
    }

    const { data, error } = await query;

    if (error) {
      this.handleError("Fetching reports", error);
    }

    const reports = (data ?? []) as WrecksReport[];

    const enrichedReports = await this.enrichReports(reports);

    if (filters.sortBy === "most-voted") {
      enrichedReports.sort(
        (a, b) => b.vote_count - a.vote_count
      );
    }

    return enrichedReports;
  }

  static async getReportById(
    reportId: string
  ): Promise<WrecksReportWithStats | null> {
    await this.getAuthenticatedUser();

    const { data, error } = await supabase
      .from("wrecks_reports")
      .select("*")
      .eq("id", reportId)
      .maybeSingle();

    if (error) {
      this.handleError("Fetching report details", error);
    }

    if (!data) {
      return null;
    }

    const [report] = await this.enrichReports([
      data as WrecksReport,
    ]);

    return report ?? null;
  }

  static async createReport(
    input: CreateWrecksReportInput
  ): Promise<WrecksReport> {
    const user = await this.getAuthenticatedUser();

    const title = input.title.trim();
    const description = input.description.trim();

    if (title.length < 8 || title.length > 140) {
      throw new Error("Report title must contain 8–140 characters.");
    }

    if (description.length < 20 || description.length > 10000) {
      throw new Error(
        "Report description must contain 20–10,000 characters."
      );
    }

    const { data, error } = await supabase
      .from("wrecks_reports")
      .insert({
        author_id: user.id,
        title,
        description,
        category: input.category,
        severity: input.severity,
      })
      .select("*")
      .single();

    if (error) {
      this.handleError("Creating report", error);
    }

    if (!data) {
      throw new Error("The report was not returned after creation.");
    }

    return data as WrecksReport;
  }

  static async getDashboardStats(): Promise<WrecksDashboardStats> {
    await this.getAuthenticatedUser();

    const [
      totalResult,
      openResult,
      inProgressResult,
      resolvedResult,
    ] = await Promise.all([
      supabase
        .from("wrecks_reports")
        .select("id", {
          count: "exact",
          head: true,
        }),

      supabase
        .from("wrecks_reports")
        .select("id", {
          count: "exact",
          head: true,
        })
        .eq("status", "Open"),

      supabase
        .from("wrecks_reports")
        .select("id", {
          count: "exact",
          head: true,
        })
        .in("status", ["Investigating", "In Progress"]),

      supabase
        .from("wrecks_reports")
        .select("id", {
          count: "exact",
          head: true,
        })
        .in("status", ["Resolved", "Closed"]),
    ]);

    if (totalResult.error) {
      this.handleError(
        "Fetching total report statistics",
        totalResult.error
      );
    }

    if (openResult.error) {
      this.handleError(
        "Fetching open report statistics",
        openResult.error
      );
    }

    if (inProgressResult.error) {
      this.handleError(
        "Fetching in-progress report statistics",
        inProgressResult.error
      );
    }

    if (resolvedResult.error) {
      this.handleError(
        "Fetching resolved report statistics",
        resolvedResult.error
      );
    }

    return {
      totalReports: totalResult.count ?? 0,
      openReports: openResult.count ?? 0,
      inProgressReports: inProgressResult.count ?? 0,
      resolvedReports: resolvedResult.count ?? 0,
    };
  }

  static async getMyReports(
    filters: WrecksReportFilters = {}
  ): Promise<WrecksReportWithStats[]> {
    const user = await this.getAuthenticatedUser();

    let query = supabase
      .from("wrecks_reports")
      .select("*")
      .eq("author_id", user.id);

    if (filters.status && filters.status !== "All") {
      query = query.eq("status", filters.status);
    }

    if (filters.category && filters.category !== "All") {
      query = query.eq("category", filters.category);
    }

    if (filters.severity && filters.severity !== "All") {
      query = query.eq("severity", filters.severity);
    }

    const search = filters.search?.trim();

    if (search) {
      const safeSearch = search.replace(/[,%()]/g, "");
      const searchPattern = `%${safeSearch}%`;

      query = query.or(
        `title.ilike.${searchPattern},description.ilike.${searchPattern}`
      );
    }

    if (filters.sortBy !== "most-voted") {
      query = query.order("created_at", {
        ascending: filters.sortBy === "oldest",
      });
    } else {
      query = query.order("created_at", {
        ascending: false,
      });
    }

    const { data, error } = await query;

    if (error) {
      this.handleError("Fetching your reports", error);
    }

    const reports = (data ?? []) as WrecksReport[];

    const enrichedReports = await this.enrichReports(reports);

    if (filters.sortBy === "most-voted") {
      enrichedReports.sort(
        (a, b) => b.vote_count - a.vote_count
      );
    }

    return enrichedReports;
  }
}

export { WrecksReportService };
