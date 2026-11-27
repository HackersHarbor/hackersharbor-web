import { supabase } from "@/lib/supabase";

export interface WrecksVoteState {
  voteCount: number;
  hasVoted: boolean;
}

class WrecksVoteService {
  private static async getAuthenticatedUser() {
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error) {
      throw new Error(`Authentication failed: ${error.message}`);
    }

    if (!user) {
      throw new Error("You must be logged in to vote.");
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

  static async getVoteState(
    reportId: string
  ): Promise<WrecksVoteState> {
    const user = await this.getAuthenticatedUser();

    if (!reportId) {
      throw new Error("A report ID is required.");
    }

    const [votesResult, userVoteResult] = await Promise.all([
      supabase
        .from("wrecks_votes")
        .select("id", { count: "exact", head: true })
        .eq("report_id", reportId),

      supabase
        .from("wrecks_votes")
        .select("id")
        .eq("report_id", reportId)
        .eq("user_id", user.id)
        .maybeSingle(),
    ]);

    if (votesResult.error) {
      this.handleError("Fetching vote count", votesResult.error);
    }

    if (userVoteResult.error) {
      this.handleError("Checking your vote", userVoteResult.error);
    }

    return {
      voteCount: votesResult.count ?? 0,
      hasVoted: Boolean(userVoteResult.data),
    };
  }

  static async addVote(reportId: string): Promise<WrecksVoteState> {
    const user = await this.getAuthenticatedUser();

    if (!reportId) {
      throw new Error("A report ID is required.");
    }

    const { data: report, error: reportError } = await supabase
      .from("wrecks_reports")
      .select("id")
      .eq("id", reportId)
      .maybeSingle();

    if (reportError) {
      this.handleError("Checking report", reportError);
    }

    if (!report) {
      throw new Error("The report could not be found.");
    }

    const { error } = await supabase
      .from("wrecks_votes")
      .insert({
        report_id: reportId,
        user_id: user.id,
      });

    if (error) {
      if (error.code === "23505") {
        return this.getVoteState(reportId);
      }

      this.handleError("Adding vote", error);
    }

    return this.getVoteState(reportId);
  }

  static async removeVote(
    reportId: string
  ): Promise<WrecksVoteState> {
    const user = await this.getAuthenticatedUser();

    if (!reportId) {
      throw new Error("A report ID is required.");
    }

    const { error } = await supabase
      .from("wrecks_votes")
      .delete()
      .eq("report_id", reportId)
      .eq("user_id", user.id);

    if (error) {
      this.handleError("Removing vote", error);
    }

    return this.getVoteState(reportId);
  }

  static async toggleVote(
    reportId: string
  ): Promise<WrecksVoteState> {
    const currentState = await this.getVoteState(reportId);

    if (currentState.hasVoted) {
      return this.removeVote(reportId);
    }

    return this.addVote(reportId);
  }

  static async getVoteCount(reportId: string): Promise<number> {
    if (!reportId) {
      throw new Error("A report ID is required.");
    }

    await this.getAuthenticatedUser();

    const { count, error } = await supabase
      .from("wrecks_votes")
      .select("id", { count: "exact", head: true })
      .eq("report_id", reportId);

    if (error) {
      this.handleError("Fetching vote count", error);
    }

    return count ?? 0;
  }
}

export { WrecksVoteService };
