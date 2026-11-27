"use client"

import type { TeachingGuide } from "../../types/practice.types"

interface ExamplesTabProps {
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
  onOpenConsole: (code: string) => void
  onNavigateToExercises: () => void
}

export default function ExamplesTab({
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
  onOpenConsole,
  onNavigateToExercises,
}: ExamplesTabProps) {
  const examples = guide?.examples ?? []

  return (
    <section style={{ marginTop: 25 }}>
      <div style={{
        fontSize: 10.8,
        fontWeight: 900,
        letterSpacing: ".14em",
        color: sea,
        textTransform: "uppercase",
      }}>
        EXAMPLES · 20 WAYS TO SEE THE IDEA
      </div>

      <h2 style={{ margin: "8px 0 7px", fontSize: 24 }}>
        Explore the concept through examples
      </h2>

      <p style={{
        color: muted,
        fontSize: 14.4,
        lineHeight: 1.8,
        margin: 0,
        maxWidth: 760,
      }}>
        Do not treat these as code to copy. Read the explanation, predict
        what Python will do, then open any example in Harbor Console and
        change one thing.
      </p>

      <div style={{
        display: "grid",
        gap: 16,
        marginTop: 20,
      }}>
        {examples.map((item: any, index: number) => (
          <section
            key={`${index}-${item.title}`}
            style={{
              padding: 20,
              border: `1px solid ${line}`,
              borderRadius: 14,
              background: panel,
            }}
          >
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 9,
            }}>
              <span style={{
                minWidth: 27,
                height: 27,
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
                lineHeight: 1.35,
                color: ink,
              }}>
                {item.title}
              </h3>
            </div>

            <p style={{
              margin: "0 0 12px",
              color: muted,
              fontSize: 13.2,
              lineHeight: 1.75,
            }}>
              {item.explanation}
            </p>

            <pre style={{
              margin: 0,
              padding: 14,
              borderRadius: 10,
              overflowX: "auto",
              background: editor,
              color: "#D5EAE1",
              fontSize: 14.4,
              lineHeight: 1.7,
            }}>
              {item.code}
            </pre>

            {item.whatPythonDoes && (
              <div style={{
                marginTop: 11,
                padding: 11,
                borderRadius: 9,
                background: darkMode ? "#10231F" : "#F0F7F4",
              }}>
                <strong style={{ color: sea }}>
                  What Python does:
                </strong>
                <span style={{ color: muted }}>
                  {" "}{item.whatPythonDoes}
                </span>
              </div>
            )}

            {item.tryIt && (
              <div style={{
                marginTop: 9,
                color: muted,
                fontSize: 13.2,
                lineHeight: 1.7,
              }}>
                <strong style={{ color: ink }}>Try it:</strong>{" "}
                {item.tryIt}
              </div>
            )}

            <button
              type="button"
              onClick={() => onOpenConsole(item.code)}
              style={{
                marginTop: 12,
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
          </section>
        ))}
      </div>

      <div
        id="examples-navigation-footer"
        data-navigation-footer="true"
        style={{
          display: "flex",
          justifyContent: "flex-start",
          marginTop: 28,
          paddingTop: 20,
          paddingBottom: 20,
          borderTop: `1px solid ${line}`,
        }}
      >
        <button
          type="button"
          onClick={onNavigateToExercises}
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
          Move To Exercises →
        </button>
      </div>
    </section>
  )
}
