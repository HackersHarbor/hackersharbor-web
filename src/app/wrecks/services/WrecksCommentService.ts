import { supabase } from "@/lib/supabase";

import type {
  CreateWrecksCommentInput,
  WrecksComment,
} from "../types/wrecks.types";

class WrecksCommentService {
  private static async getAuthenticatedUser() {
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error) {
      throw new Error(`Authentication failed: ${error.message}`);
    }

    if (!user) {
      throw new Error("You must be logged in to comment.");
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

  static async getComments(
    reportId: string
  ): Promise<WrecksComment[]> {
    await this.getAuthenticatedUser();

    if (!reportId) {
      throw new Error("A report ID is required.");
    }

    const { data, error } = await supabase
      .from("wrecks_comments")
      .select("*")
      .eq("report_id", reportId)
      .order("created_at", { ascending: true });

    if (error) {
      this.handleError("Fetching comments", error);
    }

    return (data ?? []) as WrecksComment[];
  }

  static async createComment(
    input: CreateWrecksCommentInput
  ): Promise<WrecksComment> {
    const user = await this.getAuthenticatedUser();

    const reportId = input.report_id?.trim();
    const content = input.content?.trim();

    if (!reportId) {
      throw new Error("A report ID is required.");
    }

    if (!content) {
      throw new Error("Comment cannot be empty.");
    }

    if (content.length > 3000) {
      throw new Error("Comments cannot exceed 3,000 characters.");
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

    const { data, error } = await supabase
      .from("wrecks_comments")
      .insert({
        report_id: reportId,
        author_id: user.id,
        content,
      })
      .select("*")
      .single();

    if (error) {
      this.handleError("Creating comment", error);
    }

    if (!data) {
      throw new Error("The comment was not returned after creation.");
    }

    return data as WrecksComment;
  }

  static async deleteComment(commentId: string): Promise<void> {
    const user = await this.getAuthenticatedUser();

    if (!commentId) {
      throw new Error("A comment ID is required.");
    }

    const { data: comment, error: fetchError } = await supabase
      .from("wrecks_comments")
      .select("id, author_id")
      .eq("id", commentId)
      .maybeSingle();

    if (fetchError) {
      this.handleError("Checking comment ownership", fetchError);
    }

    if (!comment) {
      throw new Error("The comment could not be found.");
    }

    if (comment.author_id !== user.id) {
      throw new Error("You can only delete your own comments.");
    }

    const { error } = await supabase
      .from("wrecks_comments")
      .delete()
      .eq("id", commentId)
      .eq("author_id", user.id);

    if (error) {
      this.handleError("Deleting comment", error);
    }
  }
}

export { WrecksCommentService };
