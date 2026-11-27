"use client";

import {

  useCallback,

  useEffect,

  useState,

  type FormEvent,

} from "react";

import ReactMarkdown from "react-markdown";

import {

  AlertCircle,

  Check,

  FileText,

  LoaderCircle,

  Pencil,

  Plus,

  Save,

  X,

} from "lucide-react";

import { MarkdownCodeBlock } from "./MarkdownCodeBlock";

import styles from "../styles/wrecks.module.css";

type ReleaseStatus = "draft" | "published";

interface WrecksRelease {

  id: string;

  title: string;

  slug?: string;

  version: string;

  summary: string;

  content: string;

  status: ReleaseStatus;

  release_type?: string;

  release_date?: string | null;

  author_id: string | null;

  created_by?: string | null;

  published_at: string | null;

  created_at: string;

  updated_at: string;

}

interface ReleasesApiResponse {

  success: boolean;

  releases?: WrecksRelease[];

  canManage?: boolean;

  release?: WrecksRelease;

  error?: string;

  diagnostic?: unknown;

}

interface ReleaseForm {

  title: string;

  version: string;

  summary: string;

  content: string;

}

const INITIAL_FORM: ReleaseForm = {

  title: "",

  version: "",

  summary: "",

  content: "",

};

function formatReleaseDate(value: string | null): string {

  if (!value) {

    return "Not published";

  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {

    return "Unknown date";

  }

  return new Intl.DateTimeFormat("en", {

    day: "numeric",

    month: "short",

    year: "numeric",

  }).format(date);

}

async function readApiResponse(

  response: Response

): Promise<ReleasesApiResponse> {

  const contentType = response.headers.get("content-type");

  if (!contentType?.includes("application/json")) {

    throw new Error(

      `The server returned an unexpected response (${response.status}). Please check the server logs.`

    );

  }

  return (await response.json()) as ReleasesApiResponse;

}

function ReleaseMarkdown({ content }: { content: string }) {

  return (

    <ReactMarkdown

      components={{

        pre({ children }) {

          return <>{children}</>;

        },

        code({ className, children }) {

          const language = className

            ?.replace("language-", "")

            .trim();

          if (className) {

            return (

              <MarkdownCodeBlock language={language}>

                {children}

              </MarkdownCodeBlock>

            );

          }

          return <code>{children}</code>;

        },

      }}

    >

      {content}

    </ReactMarkdown>

  );

}

export function ReleasesWorkspace() {

  const [releases, setReleases] = useState<WrecksRelease[]>([]);

  const [loading, setLoading] = useState(true);

  const [submitting, setSubmitting] = useState(false);

  const [canManage, setCanManage] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const [successMessage, setSuccessMessage] = useState<string | null>(

    null

  );

  const [composerOpen, setComposerOpen] = useState(false);

  const [previewMode, setPreviewMode] = useState(false);

  const [form, setForm] = useState<ReleaseForm>(INITIAL_FORM);

  // When this value exists, the composer is editing an existing release.

  const [editingReleaseId, setEditingReleaseId] = useState<string | null>(

    null

  );

  const isEditing = editingReleaseId !== null;

  const loadReleases = useCallback(async () => {

    setLoading(true);

    setError(null);

    try {

      const response = await fetch("/api/releases", {

        method: "GET",

        credentials: "same-origin",

        cache: "no-store",

      });

      const result = await readApiResponse(response);

      if (!response.ok || !result.success) {

        throw new Error(

          result.error || "Unable to load release notes."

        );

      }

      setReleases(result.releases ?? []);

      setCanManage(result.canManage === true);

    } catch (err) {

      setError(

        err instanceof Error

          ? err.message

          : "Unable to load release notes."

      );

    } finally {

      setLoading(false);

    }

  }, []);

  useEffect(() => {

    void loadReleases();

  }, [loadReleases]);

  const handleFormChange = useCallback(

    (field: keyof ReleaseForm, value: string) => {

      setForm((current) => ({

        ...current,

        [field]: value,

      }));

    },

    []

  );

  const resetComposer = () => {

    setComposerOpen(false);

    setPreviewMode(false);

    setForm(INITIAL_FORM);

    setEditingReleaseId(null);

  };

  const handleOpenComposer = () => {

    setForm(INITIAL_FORM);

    setEditingReleaseId(null);

    setPreviewMode(false);

    setError(null);

    setSuccessMessage(null);

    setComposerOpen(true);

  };

  const handleEditRelease = (release: WrecksRelease) => {

    if (submitting || release.status !== "draft") {

      return;

    }

    setForm({

      title: release.title,

      version: release.version,

      summary: release.summary ?? "",

      content: release.content ?? "",

    });

    setEditingReleaseId(release.id);

    setPreviewMode(false);

    setError(null);

    setSuccessMessage(null);

    setComposerOpen(true);

    // Bring the editor into view.

    window.requestAnimationFrame(() => {

      document

        .querySelector("[data-release-composer]")

        ?.scrollIntoView({

          behavior: "smooth",

          block: "start",

        });

    });

  };

  const handleCloseComposer = () => {

    if (submitting) {

      return;

    }

    resetComposer();

    setError(null);

  };

  const handleSaveRelease = async (

    event: FormEvent<HTMLFormElement>

  ) => {

    event.preventDefault();

    if (submitting) {

      return;

    }

    setError(null);

    setSuccessMessage(null);

    const title = form.title.trim();

    const version = form.version.trim();

    const summary = form.summary.trim();

    const content = form.content.trim();

    if (title.length < 3) {

      setError(

        "The release title must contain at least 3 characters."

      );

      return;

    }

    if (!version) {

      setError("Please enter a release version.");

      return;

    }

    if (content.length > 50000) {

      setError(

        "Release notes cannot exceed 50,000 characters."

      );

      return;

    }

    setSubmitting(true);

    try {

      const editing = editingReleaseId !== null;

      const response = await fetch("/api/releases", {

        method: editing ? "PATCH" : "POST",

        credentials: "same-origin",

        headers: {

          "Content-Type": "application/json",

        },

        body: JSON.stringify({

          ...(editing ? { id: editingReleaseId } : {}),

          title,

          version,

          summary,

          content,

          status: "draft",

        }),

      });

      const result = await readApiResponse(response);

      if (!response.ok || !result.success) {

        throw new Error(

          result.error ||

            (editing

              ? "Unable to update the release."

              : "Unable to create the release.")

        );

      }

      setSuccessMessage(

        editing

          ? `Release ${version} updated successfully.`

          : `Release ${version} saved successfully.`

      );

      resetComposer();

      await loadReleases();

    } catch (err) {

      setError(

        err instanceof Error

          ? err.message

          : isEditing

            ? "Unable to update the release."

            : "Unable to create the release."

      );

    } finally {

      setSubmitting(false);

    }

  };

  const handlePublishRelease = async (releaseId: string) => {

    if (submitting) {

      return;

    }

    const confirmed = window.confirm(

      "Are you sure you want to publish this release? It will become publicly visible."

    );

    if (!confirmed) {

      return;

    }

    setSubmitting(true);

    setError(null);

    setSuccessMessage(null);

    try {

      const response = await fetch("/api/releases", {

        method: "PATCH",

        credentials: "same-origin",

        headers: {

          "Content-Type": "application/json",

        },

        body: JSON.stringify({

          id: releaseId,

          action: "publish",

        }),

      });

      const result = await readApiResponse(response);

      if (!response.ok || !result.success) {

        throw new Error(result.error || "Unable to publish the release.");

      }

      setSuccessMessage("Release published successfully.");

      await loadReleases();

    } catch (err) {

      setError(

        err instanceof Error

          ? err.message

          : "Unable to publish the release."

      );

    } finally {

      setSubmitting(false);

    }

  };

  const draftCount = releases.filter(

    (release) => release.status === "draft"

  ).length;

  const publishedCount = releases.filter(

    (release) => release.status === "published"

  ).length;

  return (

    <section className={styles.releasesWorkspace}>

      <div className={styles.releasesHeader}>

        <div className={styles.releasesHeading}>

          <div className={styles.releasesEyebrow}>

            <FileText size={13} />

            PRODUCT UPDATES

          </div>

          <h2>Release notes</h2>

          <p>

            Track improvements, fixes, and new features

            across HackersHarbor.

          </p>

        </div>

        {canManage && (

          <button

            type="button"

            className={styles.releasesCreateButton}

            onClick={handleOpenComposer}

          >

            <Plus size={14} />

            New release

          </button>

        )}

      </div>

      <div className={styles.releasesStats}>

        <div className={styles.releasesStat}>

          <span>Total releases</span>

          <strong>{releases.length}</strong>

        </div>

        <div className={styles.releasesStat}>

          <span>Published</span>

          <strong>{publishedCount}</strong>

        </div>

        {canManage && (

          <div className={styles.releasesStat}>

            <span>Drafts</span>

            <strong>{draftCount}</strong>

          </div>

        )}

      </div>

      {error && !composerOpen && (

        <div

          className={styles.releasesError}

          role="alert"

        >

          <AlertCircle size={15} />

          <span>{error}</span>

        </div>

      )}

      {successMessage && (

        <div

          className={styles.releasesSuccess}

          role="status"

        >

          <Check size={15} />

          <span>{successMessage}</span>

        </div>

      )}

      <div className={styles.releasesList}>

        <div className={styles.releasesListHeader}>

          <div>

            <h3>Release history</h3>

            <p>Updates and development milestones</p>

          </div>

          <button

            type="button"

            className={styles.releasesRefreshButton}

            onClick={() => void loadReleases()}

            disabled={loading}

            aria-label="Refresh releases"

          >

            <LoaderCircle

              size={14}

              className={

                loading ? styles.releasesSpinning : ""

              }

            />

            Refresh

          </button>

        </div>

        {loading ? (

          <div className={styles.releasesEmpty}>

            <LoaderCircle

              size={20}

              className={styles.releasesSpinning}

            />

            <span>Loading release notes...</span>

          </div>

        ) : releases.length === 0 ? (

          <div className={styles.releasesEmpty}>

            <FileText size={25} />

            <strong>No releases yet</strong>

            <span>

              Published updates and product improvements

              will appear here.

            </span>

            {canManage && (

              <button

                type="button"

                className={styles.releasesCreateButton}

                onClick={handleOpenComposer}

              >

                <Plus size={14} />

                Create first release

              </button>

            )}

          </div>

        ) : (

          <div className={styles.releasesItems}>

            {releases.map((release) => (

              <article

                key={release.id}

                className={styles.releaseItem}

              >

                <div className={styles.releaseItemTop}>

                  <div className={styles.releaseVersion}>

                    <span>v{release.version}</span>

                    <span

                      className={

                        release.status === "published"

                          ? styles.releasePublishedBadge

                          : styles.releaseDraftBadge

                      }

                    >

                      {release.status}

                    </span>

                  </div>

                  <time>

                    {formatReleaseDate(

                      release.published_at || release.created_at

                    )}

                  </time>

                </div>

                <h4>{release.title}</h4>

                {release.summary && (

                  <p className={styles.releaseSummary}>

                    {release.summary}

                  </p>

                )}

                <div className={styles.releaseContent}>

                  <ReleaseMarkdown content={release.content} />

                </div>

                {canManage && release.status === "draft" && (

                  <div className={styles.releaseItemActions}>

                    <button

                      type="button"

                      className={styles.releasesRefreshButton}

                      onClick={() => handleEditRelease(release)}

                      disabled={submitting}

                    >

                      <Pencil size={13} />

                      Edit draft

                    </button>

                    <button

                      type="button"

                      className={styles.releasesPublishButton}

                      onClick={() =>

                        void handlePublishRelease(release.id)

                      }

                    disabled={submitting}

                    >

                      Publish

                    </button>

                  </div>

                )}

              </article>

            ))}

          </div>

        )}

      </div>

      {composerOpen && (

        <div

          className={styles.releaseComposer}

          data-release-composer

        >

          <div className={styles.releaseComposerHeader}>

            <div>

              <span>

                {isEditing ? "EDIT RELEASE" : "NEW RELEASE"}

              </span>

              <h3>

                {isEditing

                  ? "Edit release notes"

                  : "Create release notes"}

              </h3>

            </div>

            <button

              type="button"

              className={styles.releasesRefreshButton}

              onClick={handleCloseComposer}

              disabled={submitting}

              aria-label="Close release editor"

            >

              <X size={16} />

            </button>

          </div>

          <form

            className={styles.releaseForm}

            onSubmit={handleSaveRelease}

          >

            <label>

              Release title

              <input

                type="text"

                value={form.title}

                onChange={(event) =>

                  handleFormChange("title", event.target.value)

                }

                placeholder="Example: Dock Analytics improvements"

                maxLength={160}

                required

              />

            </label>

            <label>

              Version

              <input

                type="text"

                value={form.version}

                onChange={(event) =>

                  handleFormChange("version", event.target.value)

                }

                placeholder="Example: 1.2.0"

                maxLength={40}

                required

              />

            </label>

            <label>

              Summary

              <textarea

                value={form.summary}

                onChange={(event) =>

                  handleFormChange("summary", event.target.value)

                }

                placeholder="A short summary of this release..."

                rows={2}

                maxLength={500}

              />

            </label>

            <div className={styles.releaseContentHeading}>

              <label htmlFor="wrecks-release-content">

                Release notes

              </label>

              <div className={styles.releasePreviewTabs}>

                <button

                  type="button"

                  className={

                    !previewMode

                      ? styles.releasePreviewActive

                      : ""

                  }

                  onClick={() => setPreviewMode(false)}

                >

                  Write

                </button>

                <button

                  type="button"

                  className={

                    previewMode

                      ? styles.releasePreviewActive

                      : ""

                  }

                  onClick={() => setPreviewMode(true)}

                >

                  Preview

                </button>

              </div>

            </div>

            {previewMode ? (

              <div className={styles.releaseMarkdownPreview}>

                {form.content.trim() ? (

                  <ReleaseMarkdown content={form.content} />

                ) : (

                  <span>

                    Your Markdown preview will appear here.

                  </span>

                )}

              </div>

            ) : (

              <textarea

                id="wrecks-release-content"

                className={styles.releaseMarkdownEditor}

                value={form.content}

                onChange={(event) =>

                  handleFormChange("content", event.target.value)

                }

                placeholder={

                  "# What's new\n\n## Improvements\n- Describe an improvement\n\n## Fixes\n- Describe a fix"

                }

                rows={12}

                maxLength={50000}

              />

            )}

            <div className={styles.releaseEditorHint}>

              Markdown supported. Use headings, lists, links,

              and fenced code blocks.

            </div>

            {error && composerOpen && (

              <div

                className={styles.releasesError}

                role="alert"

              >

                <AlertCircle size={15} />

                <span>{error}</span>

              </div>

            )}

            <div className={styles.releaseFormActions}>

              <button

                type="button"

                className={styles.releasesCancelButton}

                onClick={handleCloseComposer}

                disabled={submitting}

              >

                Cancel

              </button>

              <button

                type="submit"

                className={styles.releasesCreateButton}

                disabled={submitting}

              >

                {submitting ? (

                  <LoaderCircle

                    size={14}

                    className={styles.releasesSpinning}

                  />

                ) : (

                  <Save size={14} />

                )}

                {submitting

                  ? "Saving..."

                  : isEditing

                    ? "Save changes"

                    : "Save draft"}

              </button>

            </div>

          </form>

        </div>

      )}

    </section>

  );

}

export default ReleasesWorkspace;
