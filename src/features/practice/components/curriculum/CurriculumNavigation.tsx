"use client"

import type { CurriculumLesson, LessonLevel } from "../../types/curriculum.types"
import LessonNavigationItem from "./LessonNavigationItem"

interface CurriculumNavigationProps {
  lessons: CurriculumLesson[]
  selectedLessonNumber: number
  solvedIds: number[]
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
  onSelectLesson: (lesson: CurriculumLesson) => void
}

const LEVELS: {
  level: LessonLevel
  description: string
  color: string
}[] = [
  {
    level: "BEGINNER",
    description: "Build the mental model.",
    color: "#0E7564",
  },
  {
    level: "INTERMEDIATE",
    description: "Turn the fundamentals into reliable solutions.",
    color: "#B36A18",
  },
  {
    level: "HARD",
    description: "Apply Python to larger and more demanding systems.",
    color: "#B83A3A",
  },
]

export default function CurriculumNavigation({
  lessons,
  selectedLessonNumber,
  solvedIds,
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
  onSelectLesson,
}: CurriculumNavigationProps) {
  return (
    <div
      style={{
        flex: "1 1 auto",
        minHeight: 0,
        minWidth: 0,
        height: "auto",
        overflowY: "scroll",
        overflowX: "hidden",
        overscrollBehaviorY: "contain",
        overscrollBehaviorX: "none",
        WebkitOverflowScrolling: "touch",
        scrollbarGutter: "stable both-edges",
        scrollbarWidth: "thin",
        boxSizing: "border-box",
        padding: "10px 10px 18px",
      }}
    >
      {LEVELS.map(({ level, description, color }) => {
        const levelLessons = lessons.filter(
          (lesson) => lesson.level === level,
        )

        if (levelLessons.length === 0) return null

        const firstNumber = levelLessons[0].number
        const lastNumber = levelLessons[levelLessons.length - 1].number

        return (
          <section
            key={level}
            aria-label={`${level} lessons`}
            style={{ marginBottom: 16 }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
                padding: "6px 6px 8px",
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: 9.6,
                    letterSpacing: 1.1,
                    fontWeight: 900,
                    color: level === "BEGINNER" ? sea : color,
                  }}
                >
                  {level}
                </div>

                <div
                  style={{
                    marginTop: 4,
                    fontSize: 9,
                    color: muted,
                  }}
                >
                  {description}
                </div>
              </div>

              <span
                style={{
                  fontSize: 8.4,
                  color: muted,
                  fontWeight: 800,
                  whiteSpace: "nowrap",
                }}
              >
                {String(firstNumber).padStart(2, "0")} —{" "}
                {String(lastNumber).padStart(2, "0")}
              </span>
            </div>

            <div
              style={{
                position: "relative",
                paddingLeft: 13,
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: 2,
                  top: 8,
                  bottom: 8,
                  width: 1,
                  background: line,
                }}
              />

              {levelLessons.map((lesson, index) => {
                const active =
                  selectedLessonNumber === lesson.number

                const solved =
                  lesson.problemId !== undefined &&
                  solvedIds.includes(lesson.problemId)

                return (
                  <div
                    key={lesson.number}
                    style={{
                      marginBottom:
                        index === levelLessons.length - 1 ? 0 : 4,
                    }}
                  >
                    <LessonNavigationItem
                      lesson={lesson}
                      active={active}
                      solved={solved}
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
                      onSelect={onSelectLesson}
                    />
                  </div>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}
