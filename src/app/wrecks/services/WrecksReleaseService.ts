import { supabase } from "@/lib/supabase";

import type {
  CreateWrecksReleaseInput,
  PublishWrecksReleaseInput,
  UpdateWrecksReleaseInput,
  WrecksRelease,
} from "../types/wrecks.types";

interface ApiErrorResponse {
  error?: string;
  message?: string;
}

class WrecksReleaseService {
  private static readonly API_BASE = "/api/wrecks/releases";

  private static async getAuthenticatedUser() {
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error) {
      throw new Error(
        `Authentication failed: ${error.message}`
      );
    }

    if (!user) {
      throw new Error(
        "You must be logged in to manage releases."
      );
    }

    return user;
  }

  private static handleError(
    operation: string,
    error: { message: string } | null
  ): never {
    throw new Error(
      `${operation} failed: ${
        error?.message ?? "Unknown Supabase error"
      }`
    );
  }

  /**
   * Sends an administrative request to the protected
   * release API routes.
   *
   * The API routes must independently verify the user's
   * authorization before performing any database writes.
   */
  private static async requestApi<T>(
    url: string,
    options: RequestInit = {}
  ): Promise<T> {
    const response = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });

    let result: unknown;

    try {
      result = await response.json();
    } catch {
      throw new Error(
        "The release service returned an invalid response."
      );
    }

    if (!response.ok) {
      const errorResult = result as ApiErrorResponse;

      throw new Error(
        errorResult.message ||
          errorResult.error ||
          `Release request failed with status ${response.status}.`
      );
    }

    return result as T;
  }

  /**
   * Retrieve all publicly published releases.
   */
  static async getPublishedReleases(): Promise<WrecksRelease[]> {
    const { data, error } = await supabase
      .from("wrecks_releases")
      .select("*")
      .eq("status", "published")
      .order("release_date", {
        ascending: false,
        nullsFirst: false,
      })
      .order("published_at", {
        ascending: false,
      });

    if (error) {
      this.handleError(
        "Fetching published releases",
        error
      );
    }

    return (data ?? []) as WrecksRelease[];
  }

  /**
   * Retrieve one publicly published release by its slug.
   */
  static async getPublishedReleaseBySlug(
    slug: string
  ): Promise<WrecksRelease | null> {
    const cleanSlug = slug.trim();

    if (!cleanSlug) {
      throw new Error("A valid release slug is required.");
    }

    const { data, error } = await supabase
      .from("wrecks_releases")
      .select("*")
      .eq("slug", cleanSlug)
      .eq("status", "published")
      .maybeSingle();

    if (error) {
      this.handleError(
        "Fetching release details",
        error
      );
    }

    return data ? (data as WrecksRelease) : null;
  }

  /**
   * Retrieve draft releases.
   */
  static async getDraftReleases(): Promise<WrecksRelease[]> {
    await this.getAuthenticatedUser();

    const result = await this.requestApi<{
      releases: WrecksRelease[];
    }>(`${this.API_BASE}?status=draft`);

    return result.releases ?? [];
  }

  /**
   * Create a release draft.
   */
  static async createRelease(
    input: CreateWrecksReleaseInput
  ): Promise<WrecksRelease> {
    await this.getAuthenticatedUser();

    const version = input.version.trim();
    const slug = input.slug.trim();
    const title = input.title.trim();

    if (!version) {
      throw new Error("Release version is required.");
    }

    if (!slug) {
      throw new Error("Release slug is required.");
    }

    if (!title) {
      throw new Error("Release title is required.");
    }

    const reportIds = [
      ...new Set(input.report_ids ?? []),
    ];

    const result = await this.requestApi<{
      release: WrecksRelease;
    }>(this.API_BASE, {
      method: "POST",
      body: JSON.stringify({
        ...input,
        version,
        slug,
        title,
        report_ids: reportIds,
      }),
    });

    if (!result.release) {
      throw new Error(
        "The release was not returned after creation."
      );
    }

    return result.release;
  }

  /**
   * Update an existing release draft.
   */
  static async updateRelease(
    releaseId: string,
    input: UpdateWrecksReleaseInput
  ): Promise<WrecksRelease> {
    await this.getAuthenticatedUser();

    const cleanId = releaseId.trim();

    if (!cleanId) {
      throw new Error("A valid release ID is required.");
    }

    const payload: UpdateWrecksReleaseInput = {
      ...input,
    };

    if (input.version !== undefined) {
      payload.version = input.version.trim();
    }

    if (input.slug !== undefined) {
      payload.slug = input.slug.trim();
    }

    if (input.title !== undefined) {
      payload.title = input.title.trim();
    }

    if (input.report_ids !== undefined) {
      payload.report_ids = [
        ...new Set(input.report_ids),
      ];
    }

    const result = await this.requestApi<{
      release: WrecksRelease;
    }>(
      `${this.API_BASE}/${encodeURIComponent(cleanId)}`,
      {
        method: "PATCH",
        body: JSON.stringify(payload),
      }
    );

    if (!result.release) {
      throw new Error(
        "The updated release was not returned."
      );
    }

    return result.release;
  }

  /**
   * Publish a release.
   */
  static async publishRelease(
    releaseId: string,
    input: PublishWrecksReleaseInput
  ): Promise<WrecksRelease> {
    await this.getAuthenticatedUser();

    const cleanId = releaseId.trim();

    if (!cleanId) {
      throw new Error("A valid release ID is required.");
    }

    if (!input.release_date) {
      throw new Error("A release date is required.");
    }

    const result = await this.requestApi<{
      release: WrecksRelease;
    }>(
      `${this.API_BASE}/${encodeURIComponent(cleanId)}/publish`,
      {
        method: "POST",
        body: JSON.stringify(input),
      }
    );

    if (!result.release) {
      throw new Error(
        "The published release was not returned."
      );
    }

    return result.release;
  }
}

export { WrecksReleaseService };
