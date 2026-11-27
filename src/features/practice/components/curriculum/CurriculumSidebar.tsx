"use client"

import type { CurriculumLesson } from "../../types/curriculum.types"
import CurriculumNavigation from "./CurriculumNavigation"

type PanelFocus = "none" | "curriculum" | "console"

interface CurriculumSidebarProps {
  lessons: CurriculumLesson[]
  selectedLessonNumber: number
  solvedIds: number[]
  solvedCount: number
  progress: number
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

  curriculumNarrow: boolean
  setCurriculumNarrow: (value: boolean | ((previous: boolean) => boolean)) => void

  panelFocus: PanelFocus
  setPanelFocus: (value: PanelFocus | ((previous: PanelFocus) => PanelFocus)) => void

  onSelectLesson: (lesson: CurriculumLesson) => void
  onBeginResize: (event: React.PointerEvent<HTMLDivElement>) => void
}

export default function CurriculumSidebar({
  lessons,
  selectedLessonNumber,
  solvedIds,
  solvedCount,
  progress,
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
  curriculumNarrow,
  setCurriculumNarrow,
  panelFocus,
  setPanelFocus,
  onSelectLesson,
  onBeginResize,
}: CurriculumSidebarProps) {
  const lessonTotal = lessons.length
  const clearedCount = Math.min(solvedCount, lessonTotal)
  const safeProgress = Math.max(0, Math.min(100, progress))

  return (
    <>
      <aside
        aria-label="Python learning path"
        style={{
          background: panel,
          borderRight: `1px solid ${line}`,
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
          position: "relative",
          height: "100%",
          minHeight: 0,
          overflow: "hidden",
          fontSize: `${12 * fontScale}px`,
          fontWeight,
          zoom: fontScale,
          transformOrigin: "left top",
        }}
      >
        <div
          style={{
            padding: "18px 16px 15px",
            borderBottom: `1px solid ${line}`,
            flex: "0 0 auto",
          }}
        >
          <div
            style={{
              fontSize: 9.6,
              fontWeight: 900,
              letterSpacing: 1.5,
              color: sea,
              marginBottom: 5,
            }}
          >
            PYTHON
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              gap: 5,
              marginBottom: 6,
            }}
          >
            <button
              type="button"
              title={
                curriculumNarrow
                  ? "Expand learning path"
                  : "Shrink learning path"
              }
              aria-label={
                curriculumNarrow
                  ? "Expand learning path"
                  : "Shrink learning path"
              }
              onClick={() => {
                setPanelFocus("none")
                setCurriculumNarrow((value) => !value)
              }}
              style={{
                border: `1px solid ${line}`,
                background: panel2,
                color: muted,
                borderRadius: "50%",
                width: 24,
                height: 22,
                cursor: "pointer",
                fontSize: 14.4,
                fontWeight: 800,
              }}
            >
              {curriculumNarrow ? "+" : "−"}
            </button>

            <button
              type="button"
              title={
                panelFocus === "curriculum"
                  ? "Restore layout"
                  : "Maximize learning path"
              }
              aria-label={
                panelFocus === "curriculum"
                  ? "Restore learning path layout"
                  : "Maximize learning path"
              }
              onClick={() => {
                setCurriculumNarrow(false)
                setPanelFocus((value) =>
                  value === "curriculum" ? "none" : "curriculum",
                )
              }}
              style={{
                border: `1px solid ${line}`,
                background:
                  panelFocus === "curriculum" ? sea : panel2,
                color:
                  panelFocus === "curriculum" ? "#fff" : muted,
                borderRadius: 6,
                width: 24,
                height: 22,
                cursor: "pointer",
                fontSize: 10.8,
                fontWeight: 900,
              }}
            >
              {panelFocus === "curriculum" ? "↙" : "□"}
            </button>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              gap: 12,
            }}
          >
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontSize: 18,
                  lineHeight: 1.15,
                  fontWeight: 850,
                  color: ink,
                }}
              >
                Learning Path
              </div>

              <div
                style={{
                  marginTop: 6,
                  fontSize: 10.8,
                  lineHeight: 1.45,
                  color: muted,
                }}
              >
                Learn. Build. Practice. Prove. — Explore in any order.
              </div>
            </div>

            <div
              style={{
                minWidth: 48,
                padding: "7px 6px",
                borderRadius: 8,
                border: `1px solid ${line}`,
                background: panel2,
                textAlign: "center",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  fontSize: 16.8,
                  lineHeight: 1,
                  fontWeight: 900,
                  color: ink,
                }}
              >
                {clearedCount}
                <span style={{ color: muted, fontWeight: 600 }}>
                  /{lessonTotal}
                </span>
              </div>

              <div
                style={{
                  marginTop: 4,
                  fontSize: 7.8,
                  letterSpacing: 0.8,
                  fontWeight: 800,
                  color: muted,
                }}
              >
                LESSONS CLEARED
              </div>
            </div>
          </div>

          <div style={{ marginTop: 14 }}>
            <div
              style={{
                height: 5,
                borderRadius: 99,
                background: darkMode ? "#172B31" : "#E6ECE8",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${safeProgress}%`,
                  height: "100%",
                  borderRadius: 99,
                  background: sea,
                  transition: "width .25s ease",
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: 6,
                fontSize: 9,
                color: muted,
              }}
            >
              <span>Overall progress</span>
              <strong style={{ color: sea }}>{safeProgress}%</strong>
            </div>
          </div>
        </div>

        <CurriculumNavigation
          lessons={lessons}
          selectedLessonNumber={selectedLessonNumber}
          solvedIds={solvedIds}
          darkMode={darkMode}
          sea={sea}
          seaSoft={seaSoft}
          ink={ink}
          muted={muted}
          line={line}
          panel={panel}
          panel2={panel2}
          fontScale={fontScale}
          fontWeight={fontWeight}
          onSelectLesson={onSelectLesson}
        />
      </aside>

      <div
        role="separator"
        aria-orientation="vertical"
        aria-label="Drag to resize Learning Path"
        title="Drag to resize Learning Path"
        onPointerDown={onBeginResize}
        style={{
          position: "absolute",
          zIndex: 100,
          top: 0,
          bottom: 0,
          left: `${curriculumNarrow ? 190 : "var(--curriculum-width, 255px)"}`,
          width: 10,
          transform: "translateX(-50%)",
          cursor: "col-resize",
          touchAction: "none",
          background: "transparent",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: 2,
            height: 48,
            transform: "translate(-50%, -50%)",
            borderRadius: 99,
            background: sea,
            opacity: 0.65,
            pointerEvents: "none",
          }}
        />
      </div>
    </>
  )
}
