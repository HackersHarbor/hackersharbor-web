
export type StudioSection =
  | "overview"
  | "explorer"
  | "sql-editor"
  | "python-editor"
  | "notebooks"
  | "statistics"
  | "eda-workspace"
  | "eda"
  | "data-quality"
  | "machine-learning"
  | "machine-learning-dashboard"
  | "python-ml"
  | "deep-learning"
  | "deep-learning-dashboard"
  | "ai-evaluation"
  | "ai-evaluation-dashboard"
  | "settings";

export interface NavigationItem {
  id: StudioSection;
  label: string;
  description: string;
  icon: string;
  group: "workspace" | "analytics" | "preferences";
}
