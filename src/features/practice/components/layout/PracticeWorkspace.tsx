"use client"

import type { ReactNode, CSSProperties } from "react"

interface PracticeWorkspaceProps {
  header: ReactNode
  toolbar: ReactNode
  children: ReactNode
  background: string
  color: string
  fontFamily?: string
  style?: CSSProperties
}

export default function PracticeWorkspace({
  header,
  toolbar,
  children,
  background,
  color,
  fontFamily = "'Inter', 'Segoe UI', system-ui, sans-serif",
  style,
}: PracticeWorkspaceProps) {
  return (
    <div
      style={{
        width: "100%",
        height: "100dvh",
        minHeight: 0,
        maxHeight: "100dvh",
        display: "grid",
        gridTemplateRows: "68px auto minmax(0, 1fr)",
        overflow: "hidden",
        background,
        color,
        fontFamily,
        ...style,
      }}
    >
      {header}
      {toolbar}

      <main
        style={{
          minWidth: 0,
          minHeight: 0,
          height: "100%",
          overflow: "hidden",
          position: "relative",
        }}
      >
        {children}
      </main>
    </div>
  )
}
