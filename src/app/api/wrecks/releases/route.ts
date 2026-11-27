
import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/navigator/supabase-server";
import { createSupabasePublicClient } from "@/lib/blog/supabase-public";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RELEASE_COLUMNS = [
  "id", "version", "slug", "title", "summary", "content", "release_type",
  "status", "release_date", "published_at", "created_by", "author_id",
  "created_at", "updated_at",
].join(", ");

const PUBLIC_RELEASE_COLUMNS = [
  "id", "version", "slug", "title", "summary", "content", "release_type",
  "release_date", "published_at", "created_at", "updated_at",
].join(", ");

type ReleaseBody = {
  id?: unknown; action?: unknown; title?: unknown; version?: unknown;
  summary?: unknown; content?: unknown;
};

type ReleaseValidationResult =
  | { error: string }
  | { title: string; version: string; summary: string; content: string; slug: string };

function isEditorOrAdmin(user: { app_metadata?: Record<string, unknown> }) {
  const role = user.app_metadata?.journal_role;
  return role === "admin" || role === "editor";
}

function errorResponse(message: string, status: number) {
  return NextResponse.json({ success: false, error: message }, { status });
}

function generateReleaseSlug(title: string, version: string) {
  const normalize = (value: string) => value.normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "").toLowerCase().trim()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return `${normalize(title)}-${normalize(version)}`;
}

function validateRelease(body: ReleaseBody): ReleaseValidationResult {
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const version = typeof body.version === "string" ? body.version.trim() : "";
  const summary = typeof body.summary === "string" ? body.summary.trim() : "";
  const content = typeof body.content === "string" ? body.content.trim() : "";
  if (title.length < 3 || title.length > 160) return { error: "The release title must contain between 3 and 160 characters." };
  if (version.length < 1 || version.length > 40) return { error: "The release version must contain between 1 and 40 characters." };
  if (summary.length > 500) return { error: "The release summary cannot exceed 500 characters." };
  if (content.length > 50000) return { error: "Release notes cannot exceed 50,000 characters." };
  const slug = generateReleaseSlug(title, version);
  if (!slug) return { error: "Unable to generate a valid release slug." };
  return { title, version, summary, content, slug };
}

function databaseErrorResponse(error: { message: string; code?: string; details?: string | null; hint?: string | null }) {
  console.error("Release notes database error:", error);
  return NextResponse.json({
    success: false,
    error: "Unable to complete the release operation.",
    ...(process.env.NODE_ENV === "development" ? { diagnostic: error } : {}),
  }, { status: error.code === "23505" ? 409 : error.code === "42501" ? 403 : 500 });
}

async function getAuthenticatedEditor() {
  const supabase = await createSupabaseServerClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) return { supabase, user: null, response: errorResponse("Please sign in to manage releases.", 401) };
  if (!isEditorOrAdmin(user)) return { supabase, user: null, response: errorResponse("Only editors and admins can manage releases.", 403) };
  return { supabase, user, response: null };
}

export async function GET() {
  try {
    const serverClient = await createSupabaseServerClient();
    const { data: { user } } = await serverClient.auth.getUser();
    const canManage = !!user && isEditorOrAdmin(user);
    const supabase = canManage ? serverClient : createSupabasePublicClient();
    let query = supabase.from("wrecks_releases").select(canManage ? RELEASE_COLUMNS : PUBLIC_RELEASE_COLUMNS);
    if (!canManage) query = query.eq("status", "published").not("published_at", "is", null);
    const { data, error } = await query
      .order("published_at", { ascending: false, nullsFirst: false })
      .order("created_at", { ascending: false })
      .limit(100);
    if (error) return databaseErrorResponse(error);
    return NextResponse.json({ success: true, releases: data ?? [], total: data?.length ?? 0, canManage }, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("Release notes GET error:", error);
    return NextResponse.json({ success: false, error: "An unexpected error occurred while loading release notes." }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { supabase, user, response } = await getAuthenticatedEditor();
    if (response || !user) return response!;
    let body: ReleaseBody;
    try { body = await request.json() as ReleaseBody; }
    catch { return errorResponse("The request body must contain valid JSON.", 400); }
    const validated = validateRelease(body);
    if ("error" in validated) return errorResponse(validated.error, 400);
    const now = new Date().toISOString();
    const { data: release, error } = await supabase.from("wrecks_releases").insert({
      title: validated.title, slug: validated.slug, version: validated.version,
      summary: validated.summary, content: validated.content, status: "draft",
      release_type: "minor", created_by: user.id, author_id: user.id, updated_at: now,
    }).select(RELEASE_COLUMNS).single();
    if (error) return databaseErrorResponse(error);
    return NextResponse.json({ success: true, message: "Release created successfully.", release }, { status: 201 });
  } catch (error) {
    console.error("Release notes POST error:", error);
    return NextResponse.json({ success: false, error: "An unexpected error occurred while creating the release." }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const { supabase, user, response } = await getAuthenticatedEditor();
    if (response || !user) return response!;
    let body: ReleaseBody;
    try { body = await request.json() as ReleaseBody; }
    catch { return errorResponse("The request body must contain valid JSON.", 400); }
    if (typeof body.id !== "string" || !body.id.trim()) return errorResponse("A valid release ID is required.", 400);
    const id = body.id.trim();
    const now = new Date().toISOString();
    if (body.action === "publish") {
      const { data: release, error } = await supabase.from("wrecks_releases").update({
        status: "published", published_at: now, release_date: now.slice(0, 10), updated_at: now,
      }).eq("id", id).eq("status", "draft").select(RELEASE_COLUMNS).maybeSingle();
      if (error) return databaseErrorResponse(error);
      if (!release) return errorResponse("The release was not found or has already been published.", 404);
      return NextResponse.json({ success: true, message: "Release published successfully.", release });
    }
    const validated = validateRelease(body);
    if ("error" in validated) return errorResponse(validated.error, 400);
    const { data: release, error } = await supabase.from("wrecks_releases").update({
      title: validated.title, slug: validated.slug, version: validated.version,
      summary: validated.summary, content: validated.content, updated_at: now,
    }).eq("id", id).eq("status", "draft").select(RELEASE_COLUMNS).maybeSingle();
    if (error) return databaseErrorResponse(error);
    if (!release) return errorResponse("The release was not found or is no longer a draft.", 404);
    return NextResponse.json({ success: true, message: "Release updated successfully.", release });
  } catch (error) {
    console.error("Release notes PATCH error:", error);
    return NextResponse.json({ success: false, error: "An unexpected error occurred while updating the release." }, { status: 500 });
  }
}
