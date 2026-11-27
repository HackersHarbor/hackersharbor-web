"use client"

import type { PracticeTab } from "../../repositories/PracticeProgressRepository"

interface PracticeToolbarProps {
  activeTab: PracticeTab
  darkMode: boolean
  sea: string
  seaSoft: string
  ink: string
  muted: string
  line: string
  panel: string
  panel2: string
  onSelectTab: (tab: PracticeTab) => void
  onOpenReference: () => void
}

const TAB_ITEMS: {
  label: PracticeTab
  icon: string
}[] = [
  { label: "Learn", icon: "▣" },
  { label: "Examples", icon: "◇" },
  { label: "Exercises", icon: "✦" },
  { label: "Quiz", icon: "⌁" },
  { label: "Reference", icon: "≡" },
]

export default function PracticeToolbar({
  activeTab,
  darkMode,
  sea,
  seaSoft,
  ink,
  muted,
  line,
  panel,
  panel2,
  onSelectTab,
  onOpenReference,
}: PracticeToolbarProps) {
  return (
    <div
      role="navigation"
      aria-label="Practice sections"
      style={{
        minHeight: 0,
        minWidth: 0,
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        gap: 4,
        padding: "10px 24px",
        background: panel2,
        borderBottom: `1px solid ${line}`,
        overflowX: "auto",
        overflowY: "hidden",
      }}
    >
      {TAB_ITEMS.map(({ label, icon }) => {
        const active = activeTab === label

        return (
          <button
            key={label}
            type="button"
            onClick={() => onSelectTab(label)}
            aria-current={active ? "page" : undefined}
            style={{
              flexShrink: 0,
              border: "none",
              background: active ? seaSoft : "transparent",
              color: active ? sea : muted,
              padding: "8px 12px",
              borderRadius: 8,
              cursor: "pointer",
              fontSize: 13.2,
              fontWeight: active ? 750 : 600,
              fontFamily: "inherit",
              whiteSpace: "nowrap",
            }}
          >
            <span
              aria-hidden="true"
              style={{ marginRight: 6 }}
            >
              {icon}
            </span>
            {label}
          </button>
        )
      })}

      <div style={{ flex: 1, minWidth: 8 }} />

      <button
        type="button"
        onClick={onOpenReference}
        aria-label="Open quick reference"
        style={{
          flexShrink: 0,
          border: `1px solid ${line}`,
          background: panel,
          color: ink,
          padding: "9px 14px",
          borderRadius: 9,
          cursor: "pointer",
          fontSize: 12,
          fontWeight: 800,
          fontFamily: "inherit",
          whiteSpace: "nowrap",
        }}
      >
        Open quick reference
      </button>
    </div>
  )
}
