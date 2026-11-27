"use client"

interface ConsoleOutputProps {
  output: string
  statusLabel?: string
  isSolved?: boolean
}

export default function ConsoleOutput({
  output,
  statusLabel = "READY",
  isSolved = false,
}: ConsoleOutputProps) {
  return (
    <div
      style={{
        borderTop: "1px solid #203A35",
        background: "#091A16",
        minHeight: 138,
        padding: "10px 12px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          color: "#789A90",
          fontSize: 10.8,
          fontWeight: 800,
          letterSpacing: 1,
          marginBottom: 8,
        }}
      >
        <span>OUTPUT</span>
        <span>{isSolved ? "WAYPOINT CLEARED ✓" : statusLabel}</span>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          marginBottom: 6,
        }}
      >
        <span
          style={{
            color: "#789A90",
            fontSize: 9.6,
            fontWeight: 800,
            letterSpacing: 1,
          }}
        >
          YOUR OUTPUT
        </span>

        <span
          style={{
            color: "#79AFA0",
            fontSize: 9.6,
            fontWeight: 800,
            fontFamily: "'SFMono-Regular', Consolas, monospace",
            whiteSpace: "nowrap",
          }}
        >
          SHIFT + ENTER TO RUN
        </span>
      </div>

      <pre
        aria-live="polite"
        style={{
          margin: 0,
          color: "#B9D6CC",
          whiteSpace: "pre-wrap",
          overflowWrap: "anywhere",
          fontFamily: "'SFMono-Regular', Consolas, monospace",
          fontSize: 11.5,
          lineHeight: 1.55,
        }}
      >
        {output || "Press Shift + Enter to run your code."}
      </pre>
    </div>
  )
}
