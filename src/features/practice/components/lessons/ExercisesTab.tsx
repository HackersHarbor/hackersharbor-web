"use client"

interface ExerciseItem {
  title: string
  prompt: string
  hint: string
  points?: number
  starterCode?: string
  correctExplanation?: string
  incorrectExplanation?: string
}

interface ExerciseGradeResult {
  status: "correct" | "incorrect" | "error"
  earned: number
  output?: string
}

interface ExercisesTabProps {
  exercises?: ExerciseItem[]
  exerciseResults: Record<string, ExerciseGradeResult | undefined>
  running: boolean
  darkMode: boolean
  sea: string
  seaSoft: string
  ink: string
  muted: string
  line: string
  panel: string
  panel2: string
  onLoadCode: (code: string) => void
  onGradeExercise: (index: number) => void
  onNavigateToQuiz: () => void
}

export default function ExercisesTab({
  exercises = [],
  exerciseResults,
  running,
  darkMode,
  sea,
  seaSoft,
  ink,
  muted,
  line,
  panel,
  panel2,
  onLoadCode,
  onGradeExercise,
  onNavigateToQuiz,
}: ExercisesTabProps) {
  const totalPoints = exercises.reduce(
    (sum, item) => sum + (item.points ?? 5),
    0
  )

  const earnedPoints = exercises.reduce(
    (sum, _, index) =>
      sum + (exerciseResults[String(index)]?.earned ?? 0),
    0
  )

  const gradedCount = exercises.filter(
    (_, index) => Boolean(exerciseResults[String(index)])
  ).length

  return (
    <section style={{ marginTop: 25 }}>
      <div style={{
        fontSize: 10.8,
        fontWeight: 900,
        letterSpacing: ".14em",
        color: sea,
        textTransform: "uppercase",
      }}>
        EXERCISES · 20 CHALLENGES
      </div>

      <h2 style={{ fontSize: 24, margin: "8px 0 7px", color: ink }}>
        Your turn · Write, run, grade
      </h2>

      <p style={{
        color: muted,
        fontSize: 14.4,
        lineHeight: 1.8,
        margin: 0,
        maxWidth: 780,
      }}>
        Each exercise is worth 5 points. Open it in Harbor Console, write your
        own solution, run it, then press <strong>Grade My Code</strong>.
        Grading checks the actual Python output, so equivalent solutions can pass.
      </p>

      <div style={{
        marginTop: 18,
        padding: 16,
        border: `1px solid ${line}`,
        borderRadius: 13,
        background: panel,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 16,
        flexWrap: "wrap",
      }}>
        <div>
          <div style={{
            fontSize: 10.8,
            fontWeight: 900,
            color: sea,
            letterSpacing: ".12em",
            textTransform: "uppercase",
          }}>
            FIRST CONTACT SCORE
          </div>
          <div style={{
            marginTop: 5,
            fontSize: 21.6,
            fontWeight: 900,
            color: ink,
          }}>
            {earnedPoints} / {totalPoints}
          </div>
        </div>

        <div style={{ color: muted, fontSize: 13.2 }}>
          {gradedCount} / {exercises.length} exercises graded
        </div>
      </div>

      <div style={{
        display: "grid",
        gap: 16,
        marginTop: 18,
      }}>
        {exercises.map((item, index) => {
          const result = exerciseResults[String(index)]
          const points = item.points ?? 5

          return (
            <section
              key={`exercise-${index}`}
              style={{
                padding: 20,
                border: `1px solid ${
                  result?.status === "correct"
                    ? "#55A982"
                    : result?.status === "incorrect" || result?.status === "error"
                      ? "#C94A42"
                      : line
                }`,
                borderRadius: 14,
                background: panel,
              }}
            >
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}>
                <span style={{
                  minWidth: 29,
                  height: 29,
                  borderRadius: 8,
                  display: "grid",
                  placeItems: "center",
                  background: seaSoft,
                  color: sea,
                  fontSize: 12,
                  fontWeight: 900,
                }}>
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 style={{
                  margin: 0,
                  fontSize: 19.2,
                  lineHeight: 1.4,
                  color: ink,
                }}>
                  {item.title}
                </h3>

                <span style={{
                  marginLeft: "auto",
                  color: muted,
                  fontSize: 10.8,
                  fontWeight: 900,
                }}>
                  {points} PTS
                </span>
              </div>

              <p style={{
                margin: "13px 0 10px",
                color: ink,
                fontSize: 14.4,
                fontWeight: 750,
                lineHeight: 1.75,
              }}>
                {item.prompt}
              </p>

              <div style={{
                padding: 11,
                borderRadius: 9,
                background: darkMode ? "#10231F" : "#F4F8F6",
                color: muted,
                fontSize: 13.2,
                lineHeight: 1.7,
              }}>
                <strong style={{ color: sea }}>Hint:</strong> {item.hint}
              </div>

              <div style={{
                marginTop: 12,
                color: muted,
                fontSize: 12,
                lineHeight: 1.6,
              }}>
                Expected output stays hidden until you grade your solution.
              </div>

              <div style={{
                display: "flex",
                gap: 8,
                flexWrap: "wrap",
                marginTop: 13,
              }}>
                <button
                  type="button"
                  onClick={() =>
                    onLoadCode(
                      item.starterCode ?? "# Write your solution below\n"
                    )
                  }
                  style={{
                    border: `1px solid ${line}`,
                    borderRadius: 8,
                    padding: "8px 11px",
                    background: panel2,
                    color: ink,
                    cursor: "pointer",
                    fontSize: 12,
                    fontWeight: 800,
                  }}
                >
                  Open in Harbor Console →
                </button>

                <button
                  type="button"
                  onClick={() => onGradeExercise(index)}
                  disabled={running}
                  style={{
                    border: "none",
                    borderRadius: 8,
                    padding: "8px 12px",
                    background: running ? "#456B60" : sea,
                    color: "#fff",
                    cursor: running ? "wait" : "pointer",
                    fontSize: 12,
                    fontWeight: 900,
                  }}
                >
                  {running ? "Grading…" : "Grade My Code ✓"}
                </button>
              </div>

              {result && (
                <div style={{
                  marginTop: 13,
                  padding: 12,
                  borderRadius: 10,
                  background: result.status === "correct"
                    ? (darkMode ? "#123126" : "#ECF8F1")
                    : (darkMode ? "#321F1E" : "#FFF1EF"),
                  color: result.status === "correct"
                    ? (darkMode ? "#A8DFC2" : "#226C4B")
                    : (darkMode ? "#F0B7B2" : "#8E302B"),
                  fontSize: 13.2,
                  lineHeight: 1.7,
                }}>
                  <strong>
                    {result.status === "correct"
                      ? `✓ Correct · ${result.earned}/${points} points`
                      : result.status === "error"
                        ? "✕ Execution error · 0 points"
                        : `✕ Not quite · ${result.earned}/${points} points`}
                  </strong>

                  <div style={{ marginTop: 5 }}>
                    {result.status === "correct"
                      ? item.correctExplanation
                      : item.incorrectExplanation}
                  </div>

                  <div style={{ marginTop: 7 }}>
                    <strong>Your latest output:</strong>{" "}
                    <code>{result.output || "No output."}</code>
                  </div>
                </div>
              )}
            </section>
          )
        })}
      </div>

      <div
        id="exercises-navigation-footer"
        data-navigation-footer="true"
        style={{
          display: "flex",
          justifyContent: "flex-start",
          marginTop: 30,
          paddingTop: 20,
          paddingBottom: 20,
          borderTop: `1px solid ${line}`,
        }}
      >
        <button
          type="button"
          onClick={onNavigateToQuiz}
          style={{
            border: "none",
            borderRadius: 10,
            padding: "13px 20px",
            background: sea,
            color: "#fff",
            cursor: "pointer",
            fontSize: 14,
            fontWeight: 900,
            letterSpacing: ".02em",
            boxShadow: "0 6px 18px rgba(8, 111, 94, .18)",
          }}
        >
          Move To Quizes →
        </button>
      </div>
    </section>
  )
}
