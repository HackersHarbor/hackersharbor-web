import type { WrecksCategory } from "../types/wrecks.types";

export interface WrecksCategoryOption {
  value: WrecksCategory;
  label: string;
  description: string;
  icon: string;
}

export const WRECKS_CATEGORY_OPTIONS: WrecksCategoryOption[] = [
  {
    value: "Bug",
    label: "Bug",
    description: "Something is broken or behaving unexpectedly.",
    icon: "bug",
  },
  {
    value: "UI / UX",
    label: "UI / UX",
    description: "An issue with the interface, layout, or user experience.",
    icon: "panels-top-left",
  },
  {
    value: "Performance",
    label: "Performance",
    description: "Slow loading, lag, or resource-related problems.",
    icon: "gauge",
  },
  {
    value: "Security",
    label: "Security",
    description: "A potential security concern or vulnerability.",
    icon: "shield-alert",
  },
  {
    value: "Feature Request",
    label: "Feature Request",
    description: "An idea for a new feature or improvement.",
    icon: "lightbulb",
  },
  {
    value: "General",
    label: "General",
    description: "Other feedback or issues that do not fit another category.",
    icon: "message-square",
  },
];

export function getWrecksCategoryOption(
  category: WrecksCategory
): WrecksCategoryOption {
  return (
    WRECKS_CATEGORY_OPTIONS.find(
      (option) => option.value === category
    ) ?? WRECKS_CATEGORY_OPTIONS[5]
  );
}
