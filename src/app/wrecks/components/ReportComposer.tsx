"use client";

import {
  useEffect,
  useState,
  type CSSProperties,
  type FormEvent,
} from "react";
import { createPortal } from "react-dom";

import {
  AlertCircle,
  AlertTriangle,
  Bug,
  CheckCircle2,
  FileText,
  Gauge,
  Lightbulb,
  LockKeyhole,
  Monitor,
  X,
} from "lucide-react";

import { WRECKS_LIMITS } from "../constants/wrecks.constants";

import type {
  CreateWrecksReportInput,
  WrecksCategory,
  WrecksSeverity,
} from "../types/wrecks.types";

import styles from "../styles/wrecks.module.css";

interface ReportComposerProps {
  submitting: boolean;
  onClose: () => void;
  onSubmit: (input: CreateWrecksReportInput) => Promise<void>;
}

const CATEGORY_OPTIONS: {
  value: WrecksCategory;
  label: string;
  description: string;
  icon: typeof Bug;
}[] = [
  {
    value: "Bug",
    label: "Bug",
    description: "Something is not working as expected.",
    icon: Bug,
  },
  {
    value: "UI / UX",
    label: "UI / UX",
    description: "A usability or interface issue.",
    icon: Monitor,
  },
  {
    value: "Performance",
    label: "Performance",
    description: "Slowdowns, delays, or resource problems.",
    icon: Gauge,
  },
  {
    value: "Security",
    label: "Security",
    description: "A potential security concern.",
    icon: LockKeyhole,
  },
  {
    value: "Feature Request",
    label: "Feature request",
    description: "An idea or improvement for the platform.",
    icon: Lightbulb,
  },
  {
    value: "General",
    label: "General",
    description: "Other feedback or suggestions.",
    icon: FileText,
  },
];

const SEVERITY_OPTIONS: {
  value: WrecksSeverity;
  label: string;
  description: string;
}[] = [
  {
    value: "Low",
    label: "Low",
    description: "Minor issue with limited impact.",
  },
  {
    value: "Medium",
    label: "Medium",
    description: "Noticeable issue affecting some users.",
  },
  {
    value: "High",
    label: "High",
    description: "Significant issue affecting core usage.",
  },
  {
    value: "Critical",
    label: "Critical",
    description: "Severe issue requiring urgent attention.",
  },
];

const DARK_THEME_VARIABLES = {
  "--wrecks-bg": "#1e1e1e",
  "--wrecks-panel": "#252526",
  "--wrecks-panel-raised": "#2d2d30",
  "--wrecks-panel-hover": "#323235",
  "--wrecks-border": "#3a3a3d",
  "--wrecks-border-soft": "#303033",
  "--wrecks-text": "#e1e1e1",
  "--wrecks-text-secondary": "#b4b4b4",
  "--wrecks-muted": "#a0a0a0",
  "--wrecks-accent": "#29b77a",
  "--wrecks-accent-hover": "#35ca8a",
  "--wrecks-accent-soft": "rgba(41, 183, 122, 0.12)",
  "--wrecks-danger": "#e36b6b",
  "--wrecks-warning": "#d6a64f",
  "--wrecks-info": "#72a9c8",
} as CSSProperties;

const LIGHT_THEME_VARIABLES = {
  "--wrecks-bg": "#f5f6f5",
  "--wrecks-panel": "#ffffff",
  "--wrecks-panel-raised": "#fafbfa",
  "--wrecks-panel-hover": "#f0f3f1",
  "--wrecks-border": "#dfe4e0",
  "--wrecks-border-soft": "#e9edea",
  "--wrecks-text": "#252a27",
  "--wrecks-text-secondary": "#59615c",
  "--wrecks-muted": "#737c75",
  "--wrecks-accent": "#168b5a",
  "--wrecks-accent-hover": "#11774c",
  "--wrecks-accent-soft": "rgba(22, 139, 90, 0.09)",
  "--wrecks-danger": "#c94f4f",
  "--wrecks-warning": "#a87920",
  "--wrecks-info": "#397eaa",
} as CSSProperties;

function detectLightTheme(): boolean {
  const studio = document.querySelector<HTMLElement>('[class*="studio"]');
  const themeHost =
    studio?.closest('[data-theme], [data-mode]') ??
    document.documentElement;

  return (
    themeHost.getAttribute("data-theme") === "light" ||
    themeHost.getAttribute("data-mode") === "light"
  );
}

export function ReportComposer({
  submitting,
  onClose,
  onSubmit,
}: ReportComposerProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<WrecksCategory>("Bug");
  const [severity, setSeverity] = useState<WrecksSeverity>("Medium");
  const [formError, setFormError] = useState<string | null>(null);
  const [portalReady, setPortalReady] = useState(false);
  const [isLightTheme, setIsLightTheme] = useState(false);

  useEffect(() => {
    setIsLightTheme(detectLightTheme());
    setPortalReady(true);
  }, []);

  useEffect(() => {
    if (!portalReady) return;

    const studio = document.querySelector<HTMLElement>('[class*="studio"]');
    const themeHost =
      studio?.closest('[data-theme], [data-mode]') ??
      document.documentElement;

    const observer = new MutationObserver(() => {
      setIsLightTheme(detectLightTheme());
    });

    observer.observe(themeHost, {
      attributes: true,
      attributeFilter: ["data-theme", "data-mode"],
    });

    return () => observer.disconnect();
  }, [portalReady]);

  const validate = (): string | null => {
    const cleanTitle = title.trim();
    const cleanDescription = description.trim();

    if (cleanTitle.length < WRECKS_LIMITS.titleMin) {
      return `Title must contain at least ${WRECKS_LIMITS.titleMin} characters.`;
    }

    if (cleanTitle.length > WRECKS_LIMITS.titleMax) {
      return `Title cannot exceed ${WRECKS_LIMITS.titleMax} characters.`;
    }

    if (cleanDescription.length < WRECKS_LIMITS.descriptionMin) {
      return `Description must contain at least ${WRECKS_LIMITS.descriptionMin} characters.`;
    }

    if (cleanDescription.length > WRECKS_LIMITS.descriptionMax) {
      return `Description cannot exceed ${WRECKS_LIMITS.descriptionMax} characters.`;
    }

    return null;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (submitting) return;

    const validationError = validate();

    if (validationError) {
      setFormError(validationError);
      return;
    }

    setFormError(null);

    try {
      await onSubmit({
        title: title.trim(),
        description: description.trim(),
        category,
        severity,
      });
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : "Unable to submit your report. Please try again."
      );
    }
  };

  const themeVariables = isLightTheme
    ? LIGHT_THEME_VARIABLES
    : DARK_THEME_VARIABLES;

  const modal = (
    <div
      className={styles.modalBackdrop}
      style={themeVariables}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !submitting) {
          onClose();
        }
      }}
    >
      <section
        className={styles.composerModal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="report-composer-title"
      >
        <div className={styles.composerHeader}>
          <div className={styles.composerHeaderIdentity}>
            <span className={styles.composerHeaderIcon}>
              <FileText size={19} />
            </span>

            <div>
              <h2 id="report-composer-title">Create a report</h2>
              <p>Share an issue or improvement with the community.</p>
            </div>
          </div>

          <button
            type="button"
            className={styles.iconButton}
            onClick={onClose}
            disabled={submitting}
            aria-label="Close report form"
          >
            <X size={17} />
          </button>
        </div>

        <form
          className={styles.composerForm}
          onSubmit={handleSubmit}
          noValidate
        >
          <div className={styles.composerBody}>
            <div className={styles.formField}>
              <div className={styles.formLabelRow}>
                <label htmlFor="wrecks-report-title">
                  Report title
                  <span className={styles.requiredMark}>*</span>
                </label>

                <span className={styles.fieldCounter}>
                  {title.length}/{WRECKS_LIMITS.titleMax}
                </span>
              </div>

              <input
                id="wrecks-report-title"
                className={styles.formInput}
                type="text"
                value={title}
                onChange={(event) => {
                  setTitle(event.target.value);
                  setFormError(null);
                }}
                placeholder="Give your report a clear title"
                minLength={WRECKS_LIMITS.titleMin}
                maxLength={WRECKS_LIMITS.titleMax}
                required
                disabled={submitting}
                autoFocus
              />

              <span className={styles.formHint}>
                Use a short, descriptive title.
              </span>
            </div>

            <div className={styles.formField}>
              <div className={styles.formLabelRow}>
                <label htmlFor="wrecks-report-description">
                  Description
                  <span className={styles.requiredMark}>*</span>
                </label>

                <span className={styles.fieldCounter}>
                  {description.length}/{WRECKS_LIMITS.descriptionMax}
                </span>
              </div>

              <textarea
                id="wrecks-report-description"
                className={styles.formTextarea}
                value={description}
                onChange={(event) => {
                  setDescription(event.target.value);
                  setFormError(null);
                }}
                placeholder="Describe what happened, what you expected, and any steps needed to reproduce the issue..."
                minLength={WRECKS_LIMITS.descriptionMin}
                maxLength={WRECKS_LIMITS.descriptionMax}
                rows={6}
                required
                disabled={submitting}
              />

              <span className={styles.formHint}>
                Include enough detail for someone else to understand the issue.
              </span>
            </div>

            <div className={styles.formField}>
              <label>
                Category
                <span className={styles.requiredMark}>*</span>
              </label>

              <div className={styles.categoryOptions}>
                {CATEGORY_OPTIONS.map((option) => {
                  const Icon = option.icon;
                  const selected = category === option.value;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      className={[
                        styles.categoryOption,
                        selected ? styles.categoryOptionSelected : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                      onClick={() => {
                        setCategory(option.value);
                        setFormError(null);
                      }}
                      aria-pressed={selected}
                      disabled={submitting}
                    >
                      <span className={styles.categoryOptionIcon}>
                        <Icon size={16} />
                      </span>

                      <span className={styles.categoryOptionText}>
                        <span className={styles.categoryOptionLabel}>
                          {option.label}
                        </span>

                        <span className={styles.categoryOptionDescription}>
                          {option.description}
                        </span>
                      </span>

                      {selected && (
                        <CheckCircle2
                          size={15}
                          className={styles.categorySelectedIcon}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={styles.formField}>
              <label>
                Severity
                <span className={styles.requiredMark}>*</span>
              </label>

              <div className={styles.severityOptions}>
                {SEVERITY_OPTIONS.map((option) => {
                  const selected = severity === option.value;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      className={[
                        styles.severityOption,
                        styles[`severityOption${option.value}`],
                        selected ? styles.severityOptionSelected : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                      onClick={() => {
                        setSeverity(option.value);
                        setFormError(null);
                      }}
                      aria-pressed={selected}
                      disabled={submitting}
                    >
                      <span className={styles.severityOptionLabel}>
                        {option.label}
                      </span>

                      <span className={styles.severityOptionDescription}>
                        {option.description}
                      </span>
                    </button>
                  );
                })}
              </div>

              <span className={styles.formHint}>
                Choose the severity based on the impact of the issue.
              </span>
            </div>

            {formError && (
              <div className={styles.formError} role="alert">
                <AlertCircle size={16} />
                <span>{formError}</span>
              </div>
            )}

            <div className={styles.composerNotice}>
              <AlertTriangle size={15} />
              <span>
                Reports are submitted under your signed-in account. Please
                avoid including passwords, tokens, or other private
                information.
              </span>
            </div>
          </div>

          <div className={styles.composerFooter}>
            <button
              type="button"
              className={styles.secondaryButton}
              onClick={onClose}
              disabled={submitting}
            >
              Cancel
            </button>

            <button
              type="submit"
              className={styles.createReportButton}
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <span className={styles.buttonSpinner} />
                  Submitting...
                </>
              ) : (
                <>
                  <FileText size={15} />
                  Submit report
                </>
              )}
            </button>
          </div>
        </form>
      </section>
    </div>
  );

  if (!portalReady) return null;

  return createPortal(modal, document.body);
}

export default ReportComposer;
