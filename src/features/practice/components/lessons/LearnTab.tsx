"use client"

import type { TeachingGuide } from "../../types/practice.types"

interface LearnTabProps {
  guide?: TeachingGuide
  darkMode: boolean
  sea: string
  seaSoft: string
  ink: string
  muted: string
  line: string
  panel: string
  panel2: string
  editor: string
  predictionChoice: string | null
  onPredictionChange: (value: string) => void
  onOpenConsole: (code: string) => void
  onNavigateToExamples: () => void
}

export default function LearnTab({
  guide,
  darkMode,
  sea,
  seaSoft,
  ink,
  muted,
  line,
  panel,
  panel2,
  editor,
  predictionChoice,
  onPredictionChange,
  onOpenConsole,
  onNavigateToExamples,
}: LearnTabProps) {
  const prediction = guide?.prediction
  const predictionAnswered = predictionChoice !== null
  const predictionIndex = predictionAnswered
    ? prediction?.options?.indexOf(predictionChoice as string) ?? -1
    : -1

  return (
    <>
      <section
        style={{
          marginTop: 25,
          padding: 20,
          border: `1px solid ${line}`,
          borderRadius: 14,
          background: panel,
        }}
      >
        <div style={{
          fontSize: 10.8,
          fontWeight: 900,
          letterSpacing: ".14em",
          color: sea,
          textTransform: "uppercase",
        }}>
          WHY THIS EXISTS
        </div>

        <h2 style={{ margin: "8px 0 10px", fontSize: 22.8 }}>
          {guide?.question}
        </h2>

        <p style={{
          margin: 0,
          color: muted,
          fontSize: 15.6,
          lineHeight: 1.85,
        }}>
          {guide?.why}
        </p>

        {guide?.opening && (
          <div style={{
            marginTop: 14,
            padding: 15,
            borderRadius: 11,
            background: darkMode ? "#10231F" : "#F0F7F4",
            color: muted,
            fontSize: 15.6,
            lineHeight: 1.9,
          }}>
            {guide.opening}
          </div>
        )}
      </section>

      <section style={{ marginTop: 14 }}>
        <div style={{
          fontSize: 10.8,
          fontWeight: 900,
          letterSpacing: ".14em",
          color: sea,
          textTransform: "uppercase",
          marginBottom: 10,
        }}>
          DEEP DIVE · READ IT LIKE A STORY
        </div>

        <div style={{ display: "grid", gap: 10 }}>
          {(guide?.deepDive ?? []).map((chapter, index) => (
            <section
              key={`${index}-${chapter.title}`}
              style={{
                padding: "6px 0 24px",
                borderBottom: `1px solid ${line}`,
              }}
            >
              <h3 style={{
                margin: "8px 0 13px",
                fontSize: 21.6,
                lineHeight: 1.35,
                color: ink,
              }}>
                {chapter.title}
              </h3>

              <div style={{
                color: muted,
                fontSize: 14.4,
                lineHeight: 1.85,
              }}>
                <p style={{ margin: "0 0 13px" }}>
                  {chapter.body}
                </p>

                {chapter.code && (
                  <>
                    <pre style={{
                      margin: "0 0 13px",
                      padding: 14,
                      borderRadius: 10,
                      overflowX: "auto",
                      background: editor,
                      color: "#D5EAE1",
                      fontSize: 14.4,
                      lineHeight: 1.75,
                    }}>
                      {chapter.code}
                    </pre>

                    <button
                      type="button"
                      onClick={() => { if (chapter.code) onOpenConsole(chapter.code) }}
                      style={{
                        margin: "-3px 0 13px",
                        border: `1px solid ${line}`,
                        borderRadius: 8,
                        padding: "7px 10px",
                        background: panel2,
                        color: ink,
                        cursor: "pointer",
                        fontSize: 12,
                        fontWeight: 800,
                      }}
                    >
                      Open in Harbor Console →
                    </button>
                  </>
                )}

                {chapter.breakdown && (
                  <div style={{
                    display: "grid",
                    gap: 7,
                    marginBottom: 13,
                  }}>
                    {chapter.breakdown.map((part) => (
                      <div
                        key={part.part}
                        style={{
                          padding: "9px 11px",
                          borderRadius: 9,
                          background: darkMode ? "#0E2027" : "#F6F9F7",
                        }}
                      >
                        <strong style={{ color: ink }}>
                          {part.part}
                        </strong>
                        <span style={{ marginLeft: 7 }}>
                          {part.meaning}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {chapter.whatPythonDoes && (
                  <div style={{
                    padding: 12,
                    borderRadius: 10,
                    background: darkMode ? "#10231F" : "#F0F7F4",
                    marginBottom: 10,
                  }}>
                    <strong style={{ color: sea }}>
                      WHAT PYTHON DOES
                    </strong>
                    <div style={{ marginTop: 5 }}>
                      {chapter.whatPythonDoes}
                    </div>
                  </div>
                )}

                {chapter.tryIt && (
                  <div style={{
                    padding: 12,
                    borderRadius: 10,
                    border: `1px dashed ${line}`,
                  }}>
                    <strong style={{ color: ink }}>TRY IT:</strong>{" "}
                    {chapter.tryIt}
                  </div>
                )}
              </div>
            </section>
          ))}
        </div>
      </section>

      <section style={{
        marginTop: 14,
        padding: 20,
        border: `1px solid ${line}`,
        borderRadius: 14,
        background: panel,
      }}>
        <div style={{
          fontSize: 10.8,
          fontWeight: 900,
          letterSpacing: ".14em",
          color: sea,
          textTransform: "uppercase",
        }}>
          WALK THROUGH IT
        </div>

        <div style={{ marginTop: 12, display: "grid", gap: 10 }}>
          {(guide?.steps ?? []).map((step, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                gap: 12,
                alignItems: "flex-start",
              }}
            >
              <span style={{
                minWidth: 25,
                height: 25,
                borderRadius: 8,
                display: "grid",
                placeItems: "center",
                background: seaSoft,
                color: sea,
                fontSize: 12,
                fontWeight: 900,
              }}>
                {index + 1}
              </span>

              <p style={{
                margin: 0,
                color: muted,
                fontSize: 14.4,
                lineHeight: 1.75,
              }}>
                {step}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section style={{
        marginTop: 14,
        padding: 20,
        border: `1px solid ${line}`,
        borderRadius: 14,
        background: panel,
      }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 10,
        }}>
          <strong style={{ fontSize: 14.4 }}>
            See the idea in code
          </strong>
          <span style={{ color: muted, fontSize: 10.8 }}>
            READ BEFORE RUNNING
          </span>
        </div>

        <pre style={{
          margin: 0,
          padding: 16,
          borderRadius: 11,
          background: editor,
          color: "#D5EAE1",
          overflow: "auto",
          fontSize: 14.4,
          lineHeight: 1.75,
        }}>
          {guide?.code}
        </pre>

        <div style={{
          marginTop: 13,
          padding: 13,
          borderRadius: 10,
          background: darkMode ? "#10231F" : "#F0F7F4",
        }}>
          <div style={{
            fontSize: 10.8,
            fontWeight: 900,
            color: sea,
            letterSpacing: ".1em",
          }}>
            WHAT PYTHON DOES
          </div>

          <p style={{
            margin: "7px 0 0",
            color: muted,
            fontSize: 14.4,
            lineHeight: 1.75,
          }}>
            {guide?.whatPythonDoes}
          </p>
        </div>
      </section>

      <section style={{
        marginTop: 16,
        padding: 20,
        border: `1px solid ${line}`,
        borderRadius: 14,
        background: panel,
      }}>
        <div style={{
          fontSize: 10.8,
          fontWeight: 900,
          color: sea,
          letterSpacing: ".14em",
          textTransform: "uppercase",
        }}>
          EXPERIMENT
        </div>

        <h3 style={{ margin: "8px 0 6px", fontSize: 19.2 }}>
          See the execution order
        </h3>

        <p style={{
          margin: 0,
          color: muted,
          fontSize: 13.2,
          lineHeight: 1.7,
        }}>
          Run the code once. Predict the output order before running it
          again. Then change one thing at a time. The goal is to observe
          cause and effect rather than copy an answer.
        </p>

        <pre style={{
          marginTop: 14,
          padding: 14,
          borderRadius: 10,
          overflowX: "auto",
          background: darkMode ? "#0B1110" : "#F5F7F6",
          fontSize: 14.4,
          lineHeight: 1.7,
        }}>
{`print("SYSTEM CHECK")
print(42)
print("42")`}
        </pre>
      </section>

      <section style={{
        marginTop: 16,
        padding: 20,
        border: `1px solid ${line}`,
        borderRadius: 14,
        background: panel,
      }}>
        <div style={{
          fontSize: 10.8,
          fontWeight: 900,
          color: sea,
          letterSpacing: ".14em",
          textTransform: "uppercase",
        }}>
          BREAK IT ON PURPOSE
        </div>

        <h3 style={{ margin: "8px 0 6px", fontSize: 19.2 }}>
          What happens when Python cannot finish reading your instruction?
        </h3>

        <p style={{
          margin: 0,
          color: muted,
          fontSize: 13.2,
          lineHeight: 1.7,
        }}>
          Predict first. Then run this deliberately broken line and read
          the error instead of treating it as a punishment.
        </p>

        <pre style={{
          marginTop: 14,
          padding: 14,
          borderRadius: 10,
          overflowX: "auto",
          background: darkMode ? "#0B1110" : "#F5F7F6",
          fontSize: 14.4,
          lineHeight: 1.7,
        }}>
{`print("Harbor online)`}
        </pre>

        <p style={{
          margin: "12px 0 0",
          color: muted,
          fontSize: 13.2,
          lineHeight: 1.7,
        }}>
          The opening quotation mark starts a string, but no closing
          quotation mark ends it. Python reaches the end of the
          instruction while still looking for that closing mark.
        </p>
      </section>

      {prediction && (
        <section style={{
          marginTop: 16,
          padding: 20,
          border: `1px solid ${line}`,
          borderRadius: 14,
          background: panel,
        }}>
          <div style={{
            fontSize: 10.8,
            fontWeight: 900,
            color: sea,
            letterSpacing: ".14em",
            textTransform: "uppercase",
          }}>
            PREDICT BEFORE YOU RUN
          </div>

          <h3 style={{ margin: "8px 0 6px", fontSize: 19.2 }}>
            {prediction.question}
          </h3>

          <p style={{
            margin: "0 0 14px",
            color: muted,
            fontSize: 13.2,
            lineHeight: 1.7,
          }}>
            Stop here before running the code. Make a prediction first.
            Then test it in Harbor Console and compare your prediction
            with Python's actual result.
          </p>

          <div style={{ display: "grid", gap: 8 }}>
            {prediction.options.map((option, index) => {
              const selected = predictionChoice === option
              const correct =
                predictionAnswered && index === prediction.correct

              return (
                <button
                  key={`${index}-${option}`}
                  type="button"
                  onClick={() => onPredictionChange(option)}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: "10px 12px",
                    borderRadius: 10,
                    border: `1px solid ${correct ? sea : line}`,
                    background: correct
                      ? darkMode ? "#102B25" : "#EEF8F4"
                      : selected
                        ? darkMode ? "#182824" : "#F3F7F5"
                        : "transparent",
                    color: correct ? sea : ink,
                    cursor: "pointer",
                  }}
                >
                  <strong style={{ marginRight: 8 }}>
                    {String.fromCharCode(65 + index)}.
                  </strong>
                  {option}
                </button>
              )
            })}
          </div>

          {predictionAnswered && (
            <div style={{
              marginTop: 12,
              padding: 12,
              borderRadius: 10,
              background: darkMode ? "#10231F" : "#F0F7F4",
              color: muted,
              fontSize: 13.2,
              lineHeight: 1.7,
            }}>
              <strong style={{ color: sea }}>
                {predictionIndex === prediction.correct
                  ? "Prediction correct."
                  : "Now compare your prediction with Python’s result."}
              </strong>{" "}
              {prediction.explanation}
            </div>
          )}
        </section>
      )}

      <section style={{
        marginTop: 16,
        padding: 20,
        border: `1px solid ${line}`,
        borderRadius: 14,
        background: panel,
      }}>
        <div style={{
          fontSize: 10.8,
          fontWeight: 900,
          color: sea,
          letterSpacing: ".14em",
          textTransform: "uppercase",
        }}>
          WHY VARIABLES WILL MATTER
        </div>

        <h3 style={{ margin: "8px 0 6px", fontSize: 19.2 }}>
          A new problem is about to appear
        </h3>

        <p style={{
          margin: 0,
          color: muted,
          fontSize: 13.2,
          lineHeight: 1.7,
        }}>
          Imagine writing <strong>print("Aurora")</strong> twenty times.
          What if the vessel's name changes tomorrow? You can write the
          value repeatedly, but repeating important data makes a program
          harder to change. Lesson 02 solves that problem by giving
          values names.
        </p>
      </section>

      <div
        id="learn-navigation-footer"
        data-navigation-footer="true"
        style={{
          display: "flex",
          justifyContent: "flex-start",
          marginTop: 34,
          paddingTop: 22,
          paddingBottom: 20,
          borderTop: `1px solid ${line}`,
        }}
      >
        <button
          type="button"
          onClick={onNavigateToExamples}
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
          Move To Examples →
        </button>
      </div>
    </>
  )
}
