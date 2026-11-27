"use client"

import type { ReactNode, RefObject } from "react"
import type { PracticeTab } from "../../repositories/PracticeProgressRepository"

export type LessonWorkspaceTab = PracticeTab | "Playground"

interface LessonWorkspaceProps {
  activeTab: LessonWorkspaceTab

  learn: ReactNode
  examples: ReactNode
  playground: ReactNode
  exercises: ReactNode
  quiz: ReactNode
  reference: ReactNode

  background: string
  scrollRef?: RefObject<HTMLElement | null>
  maxWidth?: number | string
  padding?: string
}

export default function LessonWorkspace({
  activeTab,
  learn,
  examples,
  playground,
  exercises,
  quiz,
  reference,
  background,
  scrollRef,
  maxWidth = 850,
  padding = "30px 30px 110px",
}: LessonWorkspaceProps) {
  const contentByTab: Record<LessonWorkspaceTab, ReactNode> = {
    Learn: learn,
    Examples: examples,
    Playground: playground,
    Exercises: exercises,
    Quiz: quiz,
    Reference: reference,
  }

  return (
    <section
      aria-label={`${activeTab} lesson content`}
      style={{
        minWidth: 0,
        minHeight: 0,
        height: "100%",
        maxHeight: "100%",
        overflowY: "auto",
        overflowX: "hidden",
        overscrollBehaviorY: "contain",
        overscrollBehaviorX: "none",
        WebkitOverflowScrolling: "touch",
        scrollbarGutter: "stable both-edges",
        scrollbarWidth: "thin",
        boxSizing: "border-box",
        background,
      }}
      ref={scrollRef}
    >
      <div
        style={{
          width: "100%",
          maxWidth,
          margin: "0 auto",
          padding,
          boxSizing: "border-box",
        }}
      >
        {contentByTab[activeTab]}
      </div>
    </section>
  )
}
