import { NextRequest, NextResponse } from "next/server";

import { createSupabasePublicClient } from "@/lib/blog/supabase-public";

export const dynamic = "force-dynamic";

interface ViewRequestBody {
  slug?: unknown;
}

export async function POST(request: NextRequest) {
  let body: ViewRequestBody;

  try {
    body = (await request.json()) as ViewRequestBody;
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body." },
      { status: 400 }
    );
  }

  const slug =
    typeof body.slug === "string" ? body.slug.trim() : "";

  if (!slug || slug.length > 200) {
    return NextResponse.json(
      { success: false, error: "A valid article slug is required." },
      { status: 400 }
    );
  }

  try {
    const supabase = createSupabasePublicClient();

    const { data, error } = await supabase.rpc(
      "increment_journal_article_views",
      {
        article_slug: slug,
      }
    );

    if (error) {
      console.error("Journal article view counter error:", {
        articleSlug: slug,
        message: error.message,
        code: error.code,
        details: error.details,
        hint: error.hint,
      });

      return NextResponse.json(
        { success: false, error: "Unable to record article view." },
        { status: 500 }
      );
    }

    if (data === null) {
      return NextResponse.json(
        { success: false, error: "Published article not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      viewsCount: data,
    });
  } catch (error) {
    console.error("Journal article view API error:", error);

    return NextResponse.json(
      { success: false, error: "Internal server error." },
      { status: 500 }
    );
  }
}
