"use client"

interface PlaygroundExercise {
  title: string
  goal: string
  code: string
  predict: string
  change: string
  notice: string
}

interface PlaygroundTabProps {
  playgrounds?: PlaygroundExercise[]
  darkMode: boolean
  sea: string
  ink: string
  muted: string
  line: string
  panel: string
  panel2: string
  editor: string
  onOpenConsole: (code: string) => void
}

export default function PlaygroundTab({
  playgrounds = [],
  darkMode,
  sea,
  ink,
  muted,
  line,
  panel,
  panel2,
  editor,
  onOpenConsole,
}: PlaygroundTabProps) {
  return (
    <section style={{ marginTop: 25 }}>
      <h2 style={{ fontSize: 21.6, marginBottom: 7 }}>
        Playground · Predict → Run → Change → Explain
      </h2>

      <p style={{
        color: muted,
        fontSize: 14.4,
        lineHeight: 1.75,
      }}>
        These are experiments, not demonstrations to copy. Read the goal,
        predict what Python will do, run the code in Harbor Console, change
        exactly one thing, and explain what changed.
      </p>

      <div style={{
        display: "grid",
        gap: 12,
        marginTop: 16,
      }}>
        {playgrounds.map((item, index) => (
          <section
            key={`${index}-${item.title}`}
            style={{
              padding: "6px 0 24px",
              borderBottom: `1px solid ${line}`,
            }}
          >
            <h3 style={{
              margin: "8px 0 13px",
              fontSize: 19.2,
              lineHeight: 1.4,
              color: ink,
            }}>
              {item.title}
            </h3>

            <div style={{
              color: muted,
              fontSize: 13.2,
              lineHeight: 1.75,
            }}>
              <p style={{ margin: "0 0 10px" }}>
                <strong style={{ color: ink }}>Goal:</strong>{" "}
                {item.goal}
              </p>

              <pre style={{
                margin: 0,
                padding: 13,
                borderRadius: 9,
                overflowX: "auto",
                background: editor,
                color: "#D5EAE1",
                fontSize: 14.4,
                lineHeight: 1.7,
              }}>
                {item.code}
              </pre>

              <div style={{ marginTop: 10 }}>
                <strong style={{ color: ink }}>Predict:</strong>{" "}
                {item.predict}
              </div>

              <div style={{ marginTop: 7 }}>
                <strong style={{ color: ink }}>Change:</strong>{" "}
                {item.change}
              </div>

              <div style={{
                marginTop: 7,
                padding: 10,
                borderRadius: 9,
                background: darkMode ? "#10231F" : "#F0F7F4",
              }}>
                <strong style={{ color: sea }}>Notice:</strong>{" "}
                {item.notice}
              </div>

              <button
                type="button"
                onClick={() => onOpenConsole(item.code)}
                style={{
                  marginTop: 11,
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
                Load into Harbor Console
              </button>
            </div>
          </section>
        ))}
      </div>

      {playgrounds.length === 0 && (
        <div style={{
          marginTop: 18,
          padding: 20,
          border: `1px solid ${line}`,
          borderRadius: 12,
          background: panel,
          color: muted,
          fontSize: 13.2,
          lineHeight: 1.7,
        }}>
          No playground experiments are available for this lesson yet.
        </div>
      )}
    </section>
  )
}
