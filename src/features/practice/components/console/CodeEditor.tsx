"use client"

import type { KeyboardEvent } from "react"

interface CodeEditorProps {
  code: string
  onChange: (value: string) => void
  onRun: () => void
  running: boolean
}

export default function CodeEditor({
  code,
  onChange,
  onRun,
  running,
}: CodeEditorProps) {
  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && event.shiftKey) {
      event.preventDefault()
      event.stopPropagation()

      if (!running) {
        onRun()
      }
    }
  }

  return (
    <textarea
      value={code}
      onChange={(event) => onChange(event.target.value)}
      onKeyDown={handleKeyDown}
      spellCheck={false}
      aria-label="Python code editor"
      placeholder="# Write your Python code here"
      style={{
        flex: 1,
        minHeight: 0,
        width: "100%",
        boxSizing: "border-box",
        resize: "none",
        outline: "none",
        border: "none",
        background: "#071411",
        color: "#D6E9E2",
        padding: "14px 15px",
        fontFamily: "'SFMono-Regular', Consolas, monospace",
        fontSize: 14,
        lineHeight: 1.65,
        tabSize: 4,
      }}
    />
  )
}
