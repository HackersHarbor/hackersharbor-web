"use client"

import CodeEditor from "./CodeEditor"
import ConsoleOutput from "./ConsoleOutput"

interface HarborConsoleProps {
  code: string
  starterCode: string
  output: string
  running: boolean
  consoleOpen: boolean
  consoleNarrow: boolean
  isSolved: boolean
  statusLabel?: string
  editor: string
  sea: string
  orange: string
  onCodeChange: (value: string) => void
  onRun: () => void
  onSubmit: () => void
  onReset: () => void
  onToggleNarrow: () => void
}

export default function HarborConsole({
  code,
  starterCode,
  output,
  running,
  consoleOpen,
  consoleNarrow,
  isSolved,
  statusLabel = "READY",
  editor,
  sea,
  orange,
  onCodeChange,
  onRun,
  onSubmit,
  onReset,
  onToggleNarrow,
}: HarborConsoleProps) {
  return (
    <section
      aria-label="Harbor Console"
      style={{
        gridColumn: 3,
        position: "relative",
        alignSelf: "stretch",
        justifySelf: "stretch",
        width: "100%",
        minWidth: 0,
        maxWidth: "none",
        height: "100%",
        minHeight: 0,
        maxHeight: "none",
        boxSizing: "border-box",
        zIndex: 30,
        transformOrigin: "right center",
        display: "flex",
        flexDirection: "column",
        background: editor,
        color: "#DCECE6",
        borderLeft: "1px solid #203B32",
        borderRadius: 0,
        transform: consoleOpen
          ? "translate3d(0, 0, 0)"
          : "translate3d(105%, 0, 0)",
        transition:
          "transform .38s cubic-bezier(.22,.8,.24,1), box-shadow .2s ease",
        willChange: "transform",
        boxShadow: consoleOpen
          ? "-10px 0 28px rgba(0,0,0,.14)"
          : "none",
        overflow: "hidden",
        pointerEvents: consoleOpen ? "auto" : "none",
      }}
    >
      {/* Console header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          padding: "11px 12px",
          borderBottom: "1px solid #203A35",
          background: "#0C211C",
          flexWrap: "wrap",
        }}
      >
        <div>
          <div
            style={{
              fontSize: 10.8,
              letterSpacing: 1.4,
              color: "#78A99B",
              fontWeight: 800,
            }}
          >
            HARBOR CONSOLE
          </div>

          <div
            style={{
              fontSize: 11.8,
              fontWeight: 700,
              marginTop: 3,
            }}
          >
            Python playground
          </div>
        </div>

        <div style={{
          display: "flex",
          gap: 5,
          alignItems: "center",
          flexWrap: "wrap",
        }}>
          <button
            type="button"
            title={consoleNarrow ? "Expand console" : "Shrink console"}
            aria-label={consoleNarrow ? "Expand console" : "Shrink console"}
            aria-pressed={consoleNarrow}
            onClick={onToggleNarrow}
            style={{
              border: "1px solid #2A4941",
              background: "#102A24",
              color: "#A9C8BE",
              borderRadius: 6,
              width: 24,
              height: 22,
              cursor: "pointer",
              fontSize: 14.4,
              fontWeight: 800,
            }}
          >
            {consoleNarrow ? "+" : "−"}
          </button>

          <button
            type="button"
            onClick={onReset}
            style={{
              border: "1px solid #2A4941",
              background: "#102A24",
              color: "#A9C8BE",
              borderRadius: 7,
              padding: "6px 9px",
              cursor: "pointer",
              fontSize: 10.8,
            }}
          >
            Reset
          </button>

          <button
            type="button"
            onClick={onRun}
            disabled={running}
            style={{
              border: "none",
              background: running ? "#456B60" : orange,
              color: "#fff",
              borderRadius: 7,
              padding: "6px 11px",
              cursor: running ? "wait" : "pointer",
              fontSize: 10.8,
              fontWeight: 800,
            }}
          >
            {running ? "Running…" : "Run ▶"}
          </button>

          <span
            style={{
              color: "#7FA69B",
              fontSize: 9.6,
              fontWeight: 800,
              fontFamily: "'SFMono-Regular', Consolas, monospace",
              whiteSpace: "nowrap",
              alignSelf: "center",
            }}
          >
            Shift + Enter
          </span>

          <button
            type="button"
            onClick={onSubmit}
            style={{
              border: "none",
              background: sea,
              color: "#fff",
              borderRadius: 7,
              padding: "6px 11px",
              cursor: "pointer",
              fontSize: 10.8,
              fontWeight: 800,
            }}
          >
            Submit
          </button>
        </div>
      </div>

      {/* Active file information */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 9,
          padding: "7px 12px",
          borderBottom: "1px solid #1C3430",
          color: "#7FA69B",
          fontSize: 10.8,
        }}
      >
        <span style={{ color: "#76C6A5" }}>●</span>
        main.py
        <span style={{ marginLeft: "auto" }}>Python 3</span>
      </div>

      {/* Code editor */}
      <CodeEditor
        code={code}
        onChange={onCodeChange}
        onRun={onRun}
        running={running}
      />

      {/* Execution output */}
      <ConsoleOutput
        output={output}
        statusLabel={statusLabel}
        isSolved={isSolved}
      />
    </section>
  )
}
