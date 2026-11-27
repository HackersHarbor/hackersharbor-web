"use client"

import type { CSSProperties } from "react"
import type { CurriculumLesson } from "../../types/curriculum.types"

interface LessonNavigationItemProps {
  lesson: CurriculumLesson
  active: boolean
  solved: boolean
  darkMode: boolean
  sea: string
  seaSoft: string
  ink: string
  muted: string
  line: string
  panel: string
  panel2: string
  fontScale: number
  fontWeight: number
  onSelect: (lesson: CurriculumLesson) => void
}

const stages = ["Learn", "Playground", "Exercise", "Quiz"]

export default function LessonNavigationItem({
  lesson,
  active,
  solved,
  darkMode,
  sea,
  seaSoft,
  ink,
  muted,
  line,
  panel,
  panel2,
  fontScale,
  fontWeight,
  onSelect,
}: LessonNavigationItemProps) {
  const buttonStyle: CSSProperties = {
    width: "100%",
    display: "block",
    textAlign: "left",
    border: "none",
    background: active ? seaSoft : "transparent",
    borderRadius: 8,
    marginBottom: 4,
    padding: "10px 9px 10px 8px",
    cursor: "pointer",
    color: ink,
  }

  return (
    <button
      type="button"
      aria-current={active ? "step" : undefined}
      aria-label={`Lesson ${lesson.number}: ${lesson.title}${solved ? ", completed" : ""}`}
      onClick={() => onSelect(lesson)}
      style={buttonStyle}
    >
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: 9,
        }}
      >
        <div
          style={{
            width: 28,
            height: 28,
            flex: "0 0 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 6,
            border: `1px solid ${active ? sea : line}`,
            background: active ? panel : panel2,
            color: solved ? sea : muted,
            fontSize: 9,
            fontWeight: 900,
          }}
        >
          {solved ? "✓" : String(lesson.number).padStart(2, "0")}
        </div>

        <div style={{ minWidth: 0, flex: 1 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
            }}
          >
            <span
              style={{
                fontSize: `${12 * fontScale}px`,
                lineHeight: 1.25,
                fontWeight: Math.min(950, fontWeight + 110),
              }}
            >
              {lesson.title}
            </span>

            {active && (
              <span
                style={{
                  fontSize: 6.6,
                  letterSpacing: 0.7,
                  color: sea,
                  fontWeight: 900,
                }}
              >
                CURRENT
              </span>
            )}
          </div>

          <div
            style={{
              marginTop: 4,
              fontSize: `${9 * fontScale}px`,
              lineHeight: 1.35,
              color: muted,
              fontWeight: fontScale >= 1 ? 550 : 450,
            }}
          >
            {lesson.focus}
          </div>

          <div
            style={{
              marginTop: 6,
              fontSize: 7,
              letterSpacing: 0.9,
              textTransform: "uppercase",
              fontWeight: 850,
              color: active ? sea : muted,
            }}
          >
            {lesson.problemId ? "Guided concept" : "Concept lesson"}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              marginTop: 8,
              flexWrap: "wrap",
            }}
          >
            {stages.map((stage, index) => (
              <span
                key={stage}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                }}
              >
                <span
                  style={{
                    fontSize: `${7.8 * fontScale}px`,
                    color: index === 0 ? ink : muted,
                    fontWeight:
                      index === 0
                        ? Math.min(950, fontWeight + 60)
                        : Math.max(500, fontWeight - 80),
                  }}
                >
                  {stage}
                </span>

                {index < stages.length - 1 && (
                  <span
                    style={{
                      color: line,
                      fontSize: 7.2,
                    }}
                  >
                    /
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </button>
  )
}
