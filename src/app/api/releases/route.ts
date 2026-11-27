import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RELEASE_COLUMNS = [
  "id",
  "version",
  "slug",
  "title",
  "summary",
  "content",
  "release_type",
  "status",
  "release_date",
  "published_at",
  "created_at",
  "updated_at",
].join(", ");

export async function GET() {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      console.error(
        "Public releases API: Supabase environment variables are missing."
      );

      return NextResponse.json(
        {
          success: false,
          error: "Release service is not configured.",
        },
        { status: 500 }
      );
    }

    const supabase = createClient(
      supabaseUrl,
      supabaseAnonKey,
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
          detectSessionInUrl: false,
        },
      }
    );

    const { data, error } = await supabase
      .from("wrecks_releases")
      .select(RELEASE_COLUMNS)
      .eq("status", "published")
      .order("published_at", {
        ascending: false,
        nullsFirst: false,
      })
      .order("created_at", {
        ascending: false,
      })
      .limit(100);

    if (error) {
      console.error("Public releases database error:", {
        message: error.message,
        code: error.code,
        details: error.details,
        hint: error.hint,
      });

      return NextResponse.json(
        {
          success: false,
          error: "Unable to load published releases.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        releases: data ?? [],
        total: data?.length ?? 0,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Public releases API error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "An unexpected error occurred while loading releases.",
      },
      { status: 500 }
    );
  }
}
