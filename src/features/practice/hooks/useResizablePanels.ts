"use client"

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react"

import type { PointerEvent as ReactPointerEvent } from "react"

export type ResizablePanel = "curriculum" | "console"

export type PanelFocus = "none" | ResizablePanel

interface ActiveDrag {
  panel: ResizablePanel
  startX: number
  startCurriculumWidth: number
  startConsoleWidth: number
}

interface UseResizablePanelsReturn {
  curriculumWidth: number
  consoleWidth: number
  curriculumPanelWidth: number
  consolePanelWidth: number
  curriculumNarrow: boolean
  consoleNarrow: boolean
  draggingPanel: ResizablePanel | null
  panelFocus: PanelFocus
  deckRef: React.RefObject<HTMLDivElement | null>
  setCurriculumNarrow: (value: boolean) => void
  setConsoleNarrow: (value: boolean) => void
  setPanelFocus: (value: PanelFocus) => void
  setCurriculumWidth: (value: number) => void
  setConsoleWidth: (value: number) => void
  beginPanelDrag: (
    panel: ResizablePanel,
    event: ReactPointerEvent<HTMLDivElement>,
  ) => void
}

export function useResizablePanels(): UseResizablePanelsReturn {
  const [curriculumWidth, setCurriculumWidth] = useState(255)
  const [consoleWidth, setConsoleWidth] = useState(430)

  const [curriculumNarrow, setCurriculumNarrow] = useState(false)
  const [consoleNarrow, setConsoleNarrow] = useState(false)

  const [panelFocus, setPanelFocus] = useState<PanelFocus>("none")
  const [draggingPanel, setDraggingPanel] =
    useState<ResizablePanel | null>(null)

  const deckRef = useRef<HTMLDivElement | null>(null)

  const activeDragRef = useRef<ActiveDrag | null>(null)

  const curriculumPanelWidth = curriculumNarrow
    ? 190
    : curriculumWidth

  const consolePanelWidth = consoleNarrow
    ? 330
    : consoleWidth

  const beginPanelDrag = useCallback(
    (
      panel: ResizablePanel,
      event: ReactPointerEvent<HTMLDivElement>,
    ) => {
      if (panelFocus !== "none") return

      event.preventDefault()

      activeDragRef.current = {
        panel,
        startX: event.clientX,
        startCurriculumWidth: curriculumWidth,
        startConsoleWidth: consoleWidth,
      }

      setDraggingPanel(panel)

      document.body.style.cursor = "col-resize"
      document.body.style.userSelect = "none"
    },
    [panelFocus, curriculumWidth, consoleWidth],
  )

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      const drag = activeDragRef.current
      const deck = deckRef.current

      if (!drag || !deck || panelFocus !== "none") return

      const deckWidth = deck.getBoundingClientRect().width
      const delta = event.clientX - drag.startX

      if (drag.panel === "curriculum") {
        const maxWidth = Math.max(
          190,
          Math.min(420, deckWidth - consoleWidth - 360 - 14),
        )

        const next = Math.min(
          maxWidth,
          Math.max(190, drag.startCurriculumWidth + delta),
        )

        setCurriculumWidth(next)
        setCurriculumNarrow(false)
      } else {
        const maxWidth = Math.max(
          330,
          Math.min(760, deckWidth - curriculumWidth - 360 - 14),
        )

        const next = Math.min(
          maxWidth,
          Math.max(330, drag.startConsoleWidth - delta),
        )

        setConsoleWidth(next)
        setConsoleNarrow(false)
      }
    }

    const stopDragging = () => {
      activeDragRef.current = null
      setDraggingPanel(null)

      document.body.style.cursor = ""
      document.body.style.userSelect = ""
    }

    window.addEventListener("pointermove", handlePointerMove)
    window.addEventListener("pointerup", stopDragging)
    window.addEventListener("pointercancel", stopDragging)

    return () => {
      window.removeEventListener("pointermove", handlePointerMove)
      window.removeEventListener("pointerup", stopDragging)
      window.removeEventListener("pointercancel", stopDragging)

      document.body.style.cursor = ""
      document.body.style.userSelect = ""
    }
  }, [consoleWidth, curriculumWidth, panelFocus])

  return {
    curriculumWidth,
    consoleWidth,
    curriculumPanelWidth,
    consolePanelWidth,
    curriculumNarrow,
    consoleNarrow,
    draggingPanel,
    panelFocus,
    deckRef,
    setCurriculumNarrow,
    setConsoleNarrow,
    setPanelFocus,
    setCurriculumWidth,
    setConsoleWidth,
    beginPanelDrag,
  }
}
