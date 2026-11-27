'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

import type { Problem, CurriculumLesson } from '@/features/practice/types/practice.types'
import { problems } from '@/features/practice/data/python/problems'
import { curriculumLessons, getLessonTrack, makeLessonProblem } from '@/features/practice/data/python/curriculum'
import { teachingGuide } from '@/features/practice/data/python/teaching-guide'

type Difficulty = 'Easy' | 'Medium' | 'Hard'

const difficultyColor: Record<Difficulty, string> = {
  Easy: '#16A34A',
  Medium: '#B7791F',
  Hard: '#DC2626',
}

const difficultyBgLight: Record<Difficulty, string> = {
  Easy: '#ECFDF3',
  Medium: '#FFF8E7',
  Hard: '#FFF1F2',
}

const difficultyBgDark: Record<Difficulty, string> = {
  Easy: '#0B2115',
  Medium: '#241A08',
  Hard: '#250D10',
}


function LessonPredictionPanel({
  data,
  choice,
  onChoose,
  darkMode,
  panel,
  line,
  muted,
  sea,
}: {
  data?: {
    question: string
    options: string[]
    correct: number
    explanation: string
  }
  choice: string | null
  onChoose: (value: string) => void
  darkMode: boolean
  panel: string
  line: string
  muted: string
  sea: string
}) {
  if (!data) return null

  const answered = choice !== null
  const selectedIndex = answered ? data.options.indexOf(choice) : -1

  return (
    <section
      style={{
        marginTop: 16,
        padding: 20,
        border: `1px solid ${line}`,
        borderRadius: 14,
        background: panel,
      }}
    >
      <div
        style={{
          fontSize: 10.8,
          fontWeight: 900,
          color: sea,
          letterSpacing: '.14em',
          textTransform: 'uppercase',
        }}
      >
        PREDICT BEFORE YOU RUN
      </div>

      <h3 style={{ margin: '8px 0 6px', fontSize: 19.2 }}>
        {data.question}
      </h3>

      <p
        style={{
          margin: '0 0 14px',
          color: muted,
          fontSize: 13.2,
          lineHeight: 1.7,
        }}
      >
        Stop here before running the code. Make a prediction first.
        Then test it in Harbor Console and compare your prediction with
        Python's actual result.
      </p>

      <div style={{ display: 'grid', gap: 8 }}>
        {data.options.map((option, index) => {
          const selected = choice === option
          const correct = answered && index === data.correct

          return (
            <button
              key={`${index}-${option}`}
              type="button"
              onClick={() => onChoose(option)}
              style={{
                width: '100%',
                textAlign: 'left',
                padding: '10px 12px',
                borderRadius: 10,
                border: `1px solid ${correct ? sea : line}`,
                background: correct
                  ? darkMode ? '#102B25' : '#EEF8F4'
                  : selected
                    ? darkMode ? '#182824' : '#F3F7F5'
                    : 'transparent',
                color: correct ? sea : undefined,
                cursor: 'pointer',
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

      {answered && (
        <div
          style={{
            marginTop: 12,
            padding: 12,
            borderRadius: 10,
            background: darkMode ? '#10231F' : '#F0F7F4',
            color: muted,
            fontSize: 13.2,
            lineHeight: 1.7,
          }}
        >
          <strong style={{ color: sea }}>
            {selectedIndex === data.correct
              ? 'Prediction correct.'
              : 'Now compare your prediction with Python’s result.'}
          </strong>{' '}
          {data.explanation}
        </div>
      )}
    </section>
  )
}


function QuizCard({
  number,
  data,
  darkMode,
  panel,
  panel2,
  line,
  ink,
  muted,
  sea,
  seaSoft,
  result,
  onGrade,
}: {
  number: number
  data: { question: string; options: string[]; correct: number; explanation: string; optionExplanations?: string[] }
  darkMode: boolean
  panel: string
  panel2: string
  line: string
  ink: string
  muted: string
  sea: string
  seaSoft: string
  result: { selected: number; correct: boolean; earned: number } | undefined
  onGrade: (choice: number) => void
}) {
  const [choice, setChoice] = useState<number | null>(result?.selected ?? null)

  const hasResult = Boolean(result)
  const isCorrect = result?.correct ?? false

  return (
    <div
      style={{
        padding: 18,
        border: `1px solid ${
          hasResult
            ? isCorrect
              ? '#55A982'
              : '#C94A42'
            : line
        }`,
        borderRadius: 13,
        background: panel,
      }}
    >
      <div style={{ fontSize: 10.8, fontWeight: 900, color: sea, letterSpacing: '.12em', textTransform: 'uppercase' }}>
        QUESTION {String(number).padStart(2, '0')} · 5 PTS
      </div>

      <p style={{ margin: '9px 0 12px', color: ink, fontSize: 15.6, fontWeight: 750, lineHeight: 1.7 }}>
        {data.question}
      </p>

      {data.options.map((answer, i) => (
        <button
          key={answer}
          type="button"
          onClick={() => {
            if (!hasResult) setChoice(i)
          }}
          style={{
            display: 'block',
            width: '100%',
            textAlign: 'left',
            marginTop: 8,
            padding: 11,
            border: `1px solid ${
              choice === i
                ? hasResult
                  ? i === data.correct
                    ? '#55A982'
                    : '#C94A42'
                  : sea
                : line
            }`,
            borderRadius: 9,
            background:
              choice === i
                ? hasResult
                  ? i === data.correct
                    ? (darkMode ? '#123126' : '#ECF8F1')
                    : (darkMode ? '#321F1E' : '#FFF1EF')
                  : seaSoft
                : panel2,
            color: ink,
            cursor: hasResult ? 'default' : 'pointer',
            fontSize: 13.2,
          }}
        >
          {String.fromCharCode(65 + i)}. {answer}
        </button>
      ))}

      {!hasResult && (
        <button
          type="button"
          disabled={choice === null}
          onClick={() => {
            if (choice !== null) onGrade(choice)
          }}
          style={{
            marginTop: 13,
            border: 'none',
            borderRadius: 9,
            padding: '10px 14px',
            background: choice === null ? '#78968D' : sea,
            color: '#fff',
            cursor: choice === null ? 'not-allowed' : 'pointer',
            fontSize: 12,
            fontWeight: 900,
          }}
        >
          Submit Answer ✓
        </button>
      )}

      {hasResult && (
        <div
          style={{
            marginTop: 13,
            padding: 13,
            borderRadius: 10,
            background: isCorrect
              ? (darkMode ? '#123126' : '#ECF8F1')
              : (darkMode ? '#321F1E' : '#FFF1EF'),
            color: muted,
            fontSize: 13.2,
            lineHeight: 1.75,
          }}
        >
          <strong style={{ color: isCorrect ? sea : '#C94A42' }}>
            {isCorrect ? '✓ Correct · 5/5 points' : '✕ Not quite · 0/5 points'}
          </strong>

          <div style={{ marginTop: 6 }}>
            {isCorrect
              ? data.explanation
              : `The correct answer is ${String.fromCharCode(65 + data.correct)}. ${data.explanation}`}
          </div>

          {data.optionExplanations && data.optionExplanations.length === data.options.length ? (
            <div style={{ marginTop: 12, display: 'grid', gap: 8 }}>
              <strong style={{ color: ink }}>Why each option is right or wrong</strong>
              {data.options.map((option, optionIndex) => {
                const optionIsCorrect = optionIndex === data.correct
                return (
                  <div
                    key={`${optionIndex}-${option}`}
                    style={{
                      padding: '9px 10px',
                      borderRadius: 8,
                      border: `1px solid ${optionIsCorrect ? '#55A982' : line}`,
                      background: optionIsCorrect
                        ? (darkMode ? '#123126' : '#F0F8F3')
                        : panel2,
                    }}
                  >
                    <div style={{ fontWeight: 850, color: optionIsCorrect ? sea : ink }}>
                      {String.fromCharCode(65 + optionIndex)}. {option}
                      {optionIsCorrect ? ' · Correct answer' : ' · Not correct'}
                    </div>
                    <div style={{ marginTop: 3 }}>{data.optionExplanations?.[optionIndex]}</div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div style={{ marginTop: 9 }}>
              <strong>Review the concept:</strong> Compare the selected option with the correct answer and the explanation above.
            </div>
          )}
        </div>
      )}
      </div>
  )
}

export default function Practice() {
  const [selected, setSelected] = useState<Problem>(problems[0])
  const [selectedLessonNumber, setSelectedLessonNumber] = useState(1)
  const [code, setCode] = useState(problems[0].starterCode)
  const [darkMode, setDarkMode] = useState(false)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [levelFilter, setLevelFilter] = useState<'All' | 'Beginner' | 'Intermediate' | 'Hard'>('All')
  const [curriculumNarrow, setCurriculumNarrow] = useState(false)
  const [consoleNarrow, setConsoleNarrow] = useState(false)
  const [consoleOpen, setConsoleOpen] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [panelFocus, setPanelFocus] = useState<'none' | 'curriculum' | 'console'>('none')
  const [curriculumWidth, setCurriculumWidth] = useState(255)
  const [consoleWidth, setConsoleWidth] = useState(430)
  const [draggingPanel, setDraggingPanel] = useState<'curriculum' | 'console' | null>(null)

  const curriculumPanelWidth = curriculumNarrow ? 190 : curriculumWidth
  const consolePanelWidth = consoleNarrow ? 330 : consoleWidth

  const curriculumFontScale = Math.max(
    0.86,
    Math.min(1.24, curriculumPanelWidth / 255),
  )
  const consoleFontScale = Math.max(
    0.88,
    Math.min(1.2, consolePanelWidth / 410),
  )

  const curriculumFontWeight = Math.round(
    700 + ((curriculumFontScale - 0.86) / (1.24 - 0.86)) * 180,
  )
  const consoleFontWeight = Math.round(
    650 + ((consoleFontScale - 0.88) / (1.2 - 0.88)) * 200,
  )
  const deckRef = useRef<HTMLDivElement | null>(null)
  const articleScrollRef = useRef<HTMLElement | null>(null)
  const activeDragRef = useRef<{
    panel: 'curriculum' | 'console'
    startX: number
    startCurriculumWidth: number
    startConsoleWidth: number
  } | null>(null)
  const [activeTab, setActiveTab] = useState('Learn')
  const [referenceSearch, setReferenceSearch] = useState('')
  const [output, setOutput] = useState(
    [
      'YOUR OUTPUT',
      'Press Shift + Enter to run your code.',
    ].join('\n')
  )
  const [running, setRunning] = useState(false)
  const [solvedIds, setSolvedIds] = useState<number[]>([])
  const [clearedLessons, setClearedLessons] = useState<number[]>([])
  const [progressHydrated, setProgressHydrated] = useState(false)

  const PROGRESS_KEY = 'hackersharbor-python-progress-v1'
  const CODE_KEY_PREFIX = 'hackersharbor-python-code-'

  useEffect(() => {
    const article = articleScrollRef.current
    if (!article) return

    const handleScroll = () => {
      setShowBackToTop(article.scrollTop > 320)
    }

    handleScroll()
    article.addEventListener('scroll', handleScroll, { passive: true })
    return () => article.removeEventListener('scroll', handleScroll)
  }, [activeTab, selectedLessonNumber])

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(PROGRESS_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed.clearedLessons)) {
          setClearedLessons(
            parsed.clearedLessons.filter(
              (n: unknown): n is number =>
                typeof n === 'number' && n >= 1 && n <= curriculumLessons.length,
            ),
          )
        }
        if (
          typeof parsed.selectedLessonNumber === 'number' &&
          parsed.selectedLessonNumber >= 1 &&
          parsed.selectedLessonNumber <= curriculumLessons.length
        ) {
          setSelectedLessonNumber(parsed.selectedLessonNumber)
        }
        if (
          parsed.activeTab === 'Learn' ||
          parsed.activeTab === 'Examples' ||
          parsed.activeTab === 'Exercises' ||
          parsed.activeTab === 'Quiz' ||
          parsed.activeTab === 'Reference'
        ) {
          setActiveTab(parsed.activeTab)
        }
      }
    } catch {
      // Ignore malformed local progress.
    } finally {
      setProgressHydrated(true)
    }
  }, [])

  useEffect(() => {
    if (!progressHydrated) return
    try {
      window.localStorage.setItem(
        PROGRESS_KEY,
        JSON.stringify({
          clearedLessons,
          selectedLessonNumber,
          activeTab,
          savedAt: Date.now(),
        }),
      )
    } catch {
      // Storage may be unavailable.
    }
  }, [clearedLessons, selectedLessonNumber, activeTab, progressHydrated])

  useEffect(() => {
    if (!progressHydrated) return
    try {
      const savedCode = window.localStorage.getItem(
        `${CODE_KEY_PREFIX}${selectedLessonNumber}`,
      )
      if (savedCode !== null) setCode(savedCode)
    } catch {
      // Ignore unavailable storage.
    }
  }, [selectedLessonNumber, progressHydrated])

  useEffect(() => {
    if (!progressHydrated) return
    try {
      window.localStorage.setItem(
        `${CODE_KEY_PREFIX}${selectedLessonNumber}`,
        code,
      )
    } catch {
      // Ignore unavailable storage.
    }
  }, [code, selectedLessonNumber, progressHydrated])
  const [lessonQuizChoice, setLessonQuizChoice] = useState<number | null>(null)
  const [lessonPrediction, setLessonPrediction] = useState<string | null>(null)
  const [exerciseResults, setExerciseResults] = useState<Record<string, {
    status: 'correct' | 'incorrect' | 'error'
    output: string
    earned: number
  }>>({})
  const [exerciseExplanations, setExerciseExplanations] = useState<Record<string, string>>({})
  const [revealedHints, setRevealedHints] = useState<Record<string, number>>({})
  const [exampleCodeDrafts, setExampleCodeDrafts] = useState<Record<string, string>>({})
  const [examplePredictions, setExamplePredictions] = useState<Record<string, string>>({})
  const [exampleRuns, setExampleRuns] = useState<Record<string, { status: 'success' | 'error'; output: string; predictionMatched?: boolean }>>({})
  const [exampleRunning, setExampleRunning] = useState<Record<string, boolean>>({})

  const revealNextHint = (key: string, total: number) => {
    setRevealedHints((current) => ({
      ...current,
      [key]: Math.min((current[key] ?? 0) + 1, total),
    }))
  }
  const [quizResults, setQuizResults] = useState<Record<string, {
    selected: number
    correct: boolean
    earned: number
  }>>({})

  const editorRef = useRef<HTMLTextAreaElement | null>(null)
  const pythonWorkerRef = useRef<Worker | null>(null)
  const pendingRunRef = useRef<Map<string, { resolve: (value: any) => void; reject: (reason?: any) => void }>>(new Map())

  useEffect(() => {
    try {
      const theme = localStorage.getItem('hackersharbor-theme')
      const solved = localStorage.getItem('hackersharbor-solved-problems')
      if (theme) setDarkMode(theme === 'dark')
      if (solved) {
        const parsed = JSON.parse(solved)
        if (Array.isArray(parsed)) setSolvedIds(parsed)
      }
    } catch {}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem('hackersharbor-theme', darkMode ? 'dark' : 'light')
      localStorage.setItem('hackersharbor-solved-problems', JSON.stringify(solvedIds))
    } catch {}
  }, [darkMode, solvedIds])

  const filtered = useMemo(() => {
    const levelMatches = (problem: Problem) => {
      if (levelFilter === 'All') return true
      if (levelFilter === 'Beginner') return problem.difficulty === 'Easy'
      if (levelFilter === 'Intermediate') return problem.difficulty === 'Medium'
      return problem.difficulty === 'Hard'
    }

    return problems.filter((p) => {
      const difficultyMatch = filter === 'All' || p.difficulty === filter
      const levelMatch = levelMatches(p)
      const searchMatch =
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase()) ||
        p.tags.some((tag) => tag.toLowerCase().includes(search.toLowerCase()))

      return difficultyMatch && levelMatch && searchMatch
    })
  }, [filter, levelFilter, search])

  const selectedProblem =
    problems.find((p) => p.id === selected.id) ?? problems[0]
  const activeCurriculumLesson =
    curriculumLessons.find((lesson) => lesson.number === selectedLessonNumber) ?? curriculumLessons[0]
  const activeTeachingGuide = teachingGuide[selectedLessonNumber]

  const solvedCount = solvedIds.length
  const progress = Math.round((Math.min(solvedCount, curriculumLessons.length) / curriculumLessons.length) * 100)
  const isSolved = solvedIds.includes(selectedProblem.id)

  const bg = darkMode ? '#071016' : '#F4F7F4'
  const panel = darkMode ? '#0B171D' : '#FFFFFF'
  const panel2 = darkMode ? '#0E2027' : '#F9FCF9'
  const ink = darkMode ? '#E8F2EE' : '#13231D'
  const muted = darkMode ? '#8FA9A0' : '#65756E'
  const line = darkMode ? '#193039' : '#DCE6E0'

  // Keep the Practice Python runtime dormant until the learner runs code.
  // This worker is independent of the Dock Studio Python environment.
  useEffect(() => {
    return () => {
      const worker = pythonWorkerRef.current
      if (worker) {
        worker.terminate()
        pythonWorkerRef.current = null
      }

      pendingRunRef.current.forEach(({ reject }) => {
        reject(new Error('Python worker stopped.'))
      })
      pendingRunRef.current.clear()
    }
  }, [])

  const ensurePythonWorker = (): Worker => {
    if (typeof window === 'undefined' || typeof Worker === 'undefined') {
      throw new Error('Web Workers are not available in this browser.')
    }

    if (pythonWorkerRef.current) return pythonWorkerRef.current

    const worker = new Worker('/workers/python.worker.js')
    pythonWorkerRef.current = worker

    const handleMessage = (event: MessageEvent) => {
      const message = event.data
      if (!message?.id) return

      const pending = pendingRunRef.current.get(message.id)
      if (!pending) return

      pendingRunRef.current.delete(message.id)

      if (message.type === 'result') {
        pending.resolve(message.result)
      } else if (message.type === 'error') {
        pending.reject(
          new Error(
            message.error || message.message || 'Python worker error.',
          ),
        )
      }
    }

    const handleWorkerError = (event: ErrorEvent) => {
      const message =
        event.message || 'The Python worker failed to start or crashed.'

      pendingRunRef.current.forEach(({ reject }) => {
        reject(new Error(message))
      })
      pendingRunRef.current.clear()

      worker.terminate()
      if (pythonWorkerRef.current === worker) {
        pythonWorkerRef.current = null
      }
    }

    worker.addEventListener('message', handleMessage)
    worker.addEventListener('error', handleWorkerError)

    return worker
  }

  const executePythonInWorker = (
    sourceCode: string,
  ): Promise<any> => {
    let worker: Worker

    try {
      worker = ensurePythonWorker()
    } catch (error) {
      return Promise.reject(error)
    }

    const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`

    return new Promise((resolve, reject) => {
      let settled = false

      const finish = (
        callback: (value: any) => void,
        value: any,
      ) => {
        if (settled) return
        settled = true
        window.clearTimeout(timeout)
        pendingRunRef.current.delete(id)
        callback(value)
      }

      const timeout = window.setTimeout(() => {
        finish(
          reject,
          new Error(
            'Python is taking too long to start. The worker may be blocked or unavailable.',
          ),
        )
      }, 45000)

      pendingRunRef.current.set(id, {
        resolve: (value) => finish(resolve, value),
        reject: (error) => finish(reject, error),
      })

      try {
        worker.postMessage({
          id,
          type: 'execute',
          code: sourceCode,
        })
      } catch (error) {
        finish(reject, error)
      }
    })
  }

  const sea = '#0E7564'
  const seaSoft = darkMode ? '#103A34' : '#E3F3EE'
  const orange = '#E06D32'
  const editor = darkMode ? '#061014' : '#10201B'

  // Close Harbor Console whenever the user clicks elsewhere on the page.
  // Pointer-down runs before the next click handler, so contextual buttons can
  // still open the console normally after it has been dismissed.
  useEffect(() => {
    if (!consoleOpen) return

    const closeOnOutsidePointer = (event: PointerEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return
      if (target.closest('[data-harbor-console]')) return
      if (target.closest('[data-harbor-console-toggle]')) return
      setConsoleOpen(false)
      setPanelFocus('none')
    }

    document.addEventListener('pointerdown', closeOnOutsidePointer)
    return () => document.removeEventListener('pointerdown', closeOnOutsidePointer)
  }, [consoleOpen])

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      const drag = activeDragRef.current
      const deck = deckRef.current
      if (!drag || !deck || panelFocus !== 'none') return

      const deckWidth = deck.getBoundingClientRect().width
      const delta = event.clientX - drag.startX

      if (drag.panel === 'curriculum') {
        // Keep the center learning area usable.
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
        // Keep the center learning area usable.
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
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
    }

    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerup', stopDragging)
    window.addEventListener('pointercancel', stopDragging)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', stopDragging)
      window.removeEventListener('pointercancel', stopDragging)
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
    }
  }, [consoleWidth, curriculumWidth, panelFocus])

  const beginPanelDrag = (
    panel: 'curriculum' | 'console',
    event: React.PointerEvent<HTMLDivElement>,
  ) => {
    if (panelFocus !== 'none') return

    event.preventDefault()
    activeDragRef.current = {
      panel,
      startX: event.clientX,
      startCurriculumWidth: curriculumWidth,
      startConsoleWidth: consoleWidth,
    }
    setDraggingPanel(panel)
    document.body.style.cursor = 'col-resize'
    document.body.style.userSelect = 'none'
  }

  const gradeExercise = async (exerciseIndex: number) => {
    const exercise = teachingGuide[selectedLessonNumber]?.exercises?.[exerciseIndex]
    if (!exercise || running) return

    const exerciseKey = `${selectedLessonNumber}-${exerciseIndex}`
    const requiresReflection =
      selectedLessonNumber === 2 && (exerciseIndex === 6 || exerciseIndex === 19)
    const reflection = exerciseExplanations[exerciseKey]?.trim() ?? ''

    if (requiresReflection && !reflection) {
      setOutput([
        'HARBOR CONSOLE',
        '────────────────────────',
        '',
        'EXERCISE NOT GRADED',
        'Add your written explanation in the exercise card, then grade again.',
      ].join('\n'))
      return
    }

    /*
     * Lesson 2 has explicit variable-name and final-state requirements.
     * The learner may solve the task in any valid way, but the named values
     * must exist after execution. These checks run in the same Python process
     * immediately after the learner's code.
     */
    const lessonTwoStateChecks: Record<number, string> = {
      0: `globals().get("crew_size", "__MISSING__") == 4`,
      1: `globals().get("vessel_name", "__MISSING__") == "Aurora"`,
      2: `globals().get("learner_name", "__MISSING__") == "Mira" and globals().get("learner_age", "__MISSING__") == 21`,
      3: `globals().get("ticket_price", "__MISSING__") == 12`,
      4: `globals().get("crew_size", "__MISSING__") == 6`,
      5: `globals().get("capacity", "__MISSING__") == 15 and globals().get("occupied", "__MISSING__") == 9 and globals().get("available", "__MISSING__") == 6`,
      6: `globals().get("borrowed_books", "__MISSING__") == 3`,
      7: `globals().get("dock_2", "__MISSING__") == 4 and globals().get("crew_count", "__MISSING__") == 6`,
      8: `globals().get("fuel_level", "__MISSING__") == 82.5`,
      9: `globals().get("score", "__MISSING__") == 5`,
      10: `globals().get("fuel_level", "__MISSING__") == 48`,
      11: `globals().get("score", "__MISSING__") == 13`,
      12: `globals().get("crew_text", "__MISSING__") == "27" and globals().get("crew_count", "__MISSING__") == 30`,
      13: `globals().get("dock_number", "__MISSING__") == 7 and globals().get("dock_label", "__MISSING__") == "Dock 7"`,
      14: `globals().get("is_dock_open", "__MISSING__") is True`,
      15: `"arrival_time" in globals() and globals().get("arrival_time") is None`,
      16: `globals().get("item_price", "__MISSING__") == 45 and globals().get("item_quantity", "__MISSING__") == 4 and globals().get("total_cost", "__MISSING__") == 180`,
      17: `globals().get("first_dock", "__MISSING__") == "South" and globals().get("second_dock", "__MISSING__") == "North"`,
      18: `globals().get("vessel_name", "__MISSING__") == "Aurora" and globals().get("crew_size", "__MISSING__") == 6 and globals().get("capacity", "__MISSING__") == 10 and globals().get("available_places", "__MISSING__") == 4 and globals().get("is_ready", "__MISSING__") is True`,
      19: `globals().get("vessel_name", "__MISSING__") == "Aurora" and globals().get("ticket_price", "__MISSING__") == 25 and globals().get("ticket_count", "__MISSING__") == 3 and globals().get("booking_status", "__MISSING__") == "Confirmed" and globals().get("total_cost", "__MISSING__") == 75`,
    }

    const stateCheck =
      selectedLessonNumber === 2 ? lessonTwoStateChecks[exerciseIndex] : undefined
    const checkMarker = '__HARBOR_EXERCISE_STATE__:'
    const sourceToRun = stateCheck
      ? [
          code,
          '',
          '# HackersHarbor exercise state check',
          'try:',
          `    __harbor_exercise_state_ok = bool(${stateCheck})`,
          'except Exception:',
          '    __harbor_exercise_state_ok = False',
          `print("${checkMarker}" + ("PASS" if __harbor_exercise_state_ok else "FAIL"))`,
        ].join('\n')
      : code

    setConsoleOpen(true)
    setPanelFocus('none')
    setRunning(true)

    try {
      const result = await executePythonInWorker(sourceToRun)
      const rawOutput =
        result?.text ??
        (result?.error ? String(result.error) : '') ??
        ''

      let actualOutput = rawOutput
      let statePassed = true

      if (stateCheck) {
        const markerPosition = rawOutput.lastIndexOf(checkMarker)
        const markerLine =
          markerPosition >= 0
            ? rawOutput.slice(markerPosition).split('\n')[0].trim()
            : ''

        statePassed = markerLine === `${checkMarker}PASS`
        actualOutput =
          markerPosition >= 0
            ? rawOutput.slice(0, markerPosition).replace(/\n+$/, '')
            : rawOutput
      }

      const normalize = (value: string) =>
        value.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim()

      const outputPassed =
        normalize(actualOutput) === normalize(exercise.expected ?? '')
      const executionPassed =
        result?.success !== false && result?.type !== 'error'
      const passed = executionPassed && outputPassed && statePassed

      const earned = passed ? (exercise.points ?? 5) : 0

      setExerciseResults((current) => ({
        ...current,
        [exerciseKey]: {
          status: passed ? 'correct' : 'incorrect',
          output: actualOutput,
          earned,
        },
      }))

      const stateFeedback = stateCheck
        ? statePassed
          ? 'Required variable names and final values: verified.'
          : 'The printed output may look right, but one or more required variables are missing or have the wrong final value.'
        : ''

      const reflectionFeedback = requiresReflection
        ? 'Written explanation: submitted. The page checks that a response is present; it does not automatically judge the quality of the explanation.'
        : ''

      setOutput([
        'HARBOR CONSOLE',
        '────────────────────────',
        '',
        'EXERCISE GRADE',
        passed ? '✓ CORRECT' : '✕ NOT QUITE',
        '',
        'EXPECTED',
        exercise.expected,
        '',
        'YOUR OUTPUT',
        actualOutput || 'No output.',
        ...(stateFeedback ? ['', 'VARIABLE CHECK', stateFeedback] : []),
        ...(reflectionFeedback ? ['', 'WRITTEN EXPLANATION', reflectionFeedback] : []),
        '',
        'SCORE',
        `${earned} / ${exercise.points ?? 5}`,
      ].join('\n'))
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error)

      setExerciseResults((current) => ({
        ...current,
        [exerciseKey]: {
          status: 'error',
          output: message,
          earned: 0,
        },
      }))

      setOutput([
        'HARBOR CONSOLE',
        '────────────────────────',
        '',
        'EXERCISE GRADE',
        '✕ EXECUTION ERROR',
        '',
        message,
      ].join('\n'))
    } finally {
      setRunning(false)
    }
  }

  const runCode = async () => {
    if (running) return

    setRunning(true)

    setOutput(
      [
        'HARBOR CONSOLE',
        '────────────────────────',
        '',
        'STATUS',
        'Starting Python...',
      ].join('\n')
    )

    try {
      const result = await executePythonInWorker(code)

      const actualOutput =
        result?.text ??
        (result?.error ? String(result.error) : '') ??
        ''

      if (result?.success === false || result?.type === 'error') {
        setOutput(
          [
            'HARBOR CONSOLE',
            '────────────────────────',
            '',
            'YOUR OUTPUT',
            actualOutput || 'Python execution failed.',
            '',
            'STATUS',
            'Execution error',
          ].join('\n')
        )
        return
      }

      setOutput(
        [
          'HARBOR CONSOLE',
          '────────────────────────',
          '',
          'YOUR OUTPUT',
          actualOutput || '(no output)',
          '',
          'STATUS',
          'Execution completed',
        ].join('\n')
      )
    } catch (error) {
      const message =
        error instanceof Error ? error.message : String(error)

      setOutput(
        [
          'HARBOR CONSOLE',
          '────────────────────────',
          '',
          'YOUR OUTPUT',
          message,
          '',
          'STATUS',
          'Execution error',
        ].join('\n')
      )
    } finally {
      setRunning(false)
    }
  }

  const submit = () => {
    if (!solvedIds.includes(selectedProblem.id)) {
      setSolvedIds((current) => [...current, selectedProblem.id])
    }
    setOutput(
      [
        'HARBOR CONSOLE',
        '────────────────────────',
        'Submission accepted locally.',
        '',
        'Visible tests   ✓',
        'Progress        +50 XP',
        'Next waypoint   unlocked',
      ].join('\n')
    )
  }

  const selectProblem = (problem: Problem) => {
    setLessonQuizChoice(null)
    setLessonPrediction(null)
    setSelected(problem)
    setSelectedLessonNumber(problem.id)
    setCode(problem.starterCode)
    setOutput(
      [
        'YOUR OUTPUT',
        'Press Shift + Enter to run your code.',
      ].join('\n')
    )
    setActiveTab('Learn')
  }

  // Open the shared Harbor Console with code supplied by the article.
  // Keeping this in one helper makes every contextual "open/load" action behave the same way.
  const openHarborConsoleWithCode = (nextCode: string) => {
    setCode(nextCode)
    setPanelFocus('none')
    setConsoleOpen(true)
  }

  useEffect(() => {
    const editor = editorRef.current
    if (!editor) return

    const handleNativeRunShortcut = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' || !event.shiftKey) return

      event.preventDefault()
      event.stopPropagation()

      if (!running) {
        runCode()
      }
    }

    editor.addEventListener('keydown', handleNativeRunShortcut, true)

    return () => {
      editor.removeEventListener('keydown', handleNativeRunShortcut, true)
    }
  }, [running, selectedProblem.id, code])

  const tabItems = [
    ['Learn', '▣'],
    ['Examples', '◇'],
    ['Exercises', '✦'],
    ['Quiz', '⌁'],
    ['Reference', '▤'],
  ]

  return (
    <>
      <div
      style={{
        width: '100%',
        height: '100dvh',
        minHeight: 0,
        maxHeight: '100dvh',
        display: 'grid',
        gridTemplateRows: '68px auto minmax(0, 1fr)',
        overflow: 'hidden',
        background: bg,
        color: ink,
        fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
      }}
    >
      {/* DISTINCTIVE HARBOR HEADER */}
      <header
        style={{
          height: '68px',
          minHeight: 0,
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          padding: '0 24px',
          background: panel,
          borderBottom: `1px solid ${line}`,
          position: 'relative',
          zIndex: 20,
        }}
      >
        <Link
          href="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            textDecoration: 'none',
            color: ink,
            minWidth: 188,
          }}
        >
          <Image src="/logo.png" alt="HackersHarbor" width={36} height={36} />
          <span style={{ fontWeight: 750, letterSpacing: '-0.5px' }}>
            Hackers<span style={{ color: sea }}>Harbor</span>
          </span>
        </Link>

        <div
          style={{
            height: 30,
            width: 1,
            background: line,
          }}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <span
            style={{
              fontSize: 12,
              letterSpacing: '1.6px',
              textTransform: 'uppercase',
              color: muted,
              fontWeight: 750,
            }}
          >
            The Learning Deck
          </span>
          <span style={{ fontSize: 15.6, fontWeight: 650 }}>
            Python • Practice Voyage
          </span>
        </div>

        <div style={{ flex: 1 }} />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: 13.2,
            color: muted,
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: '#29A36A',
              boxShadow: '0 0 0 4px rgba(41,163,106,.10)',
            }}
          />
          Learning progress {progress}%
        </div>

        <button
          type="button"
          onClick={() => setDarkMode((v) => !v)}
          aria-label="Toggle color theme"
          style={{
            width: 38,
            height: 38,
            borderRadius: 11,
            border: `1px solid ${line}`,
            background: panel2,
            color: ink,
            cursor: 'pointer',
            fontSize: 18,
          }}
        >
          {darkMode ? '☼' : '◐'}
        </button>

        <Link
          href="/dashboard"
          style={{
            textDecoration: 'none',
            color: '#fff',
            background: sea,
            padding: '10px 14px',
            borderRadius: 10,
            fontSize: 13.2,
            fontWeight: 750,
          }}
        >
          Dashboard
        </Link>
      </header>

      {/* LEARNING TOOLBAR */}
      <div
        style={{
          minHeight: 0,
          minWidth: 0,
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          padding: '10px 24px',
          background: panel2,
          borderBottom: `1px solid ${line}`,
          overflowX: 'auto',
          overflowY: 'hidden',
        }}
      >
        {tabItems.map(([label, icon]) => (
          <button
            key={label}
            type="button"
            onClick={() => setActiveTab(label)}
            style={{
              border: 'none',
              background: activeTab === label ? seaSoft : 'transparent',
              color: activeTab === label ? sea : muted,
              padding: '8px 12px',
              borderRadius: 8,
              cursor: 'pointer',
              fontSize: 13.2,
              fontWeight: activeTab === label ? 750 : 600,
              fontFamily: 'inherit',
            }}
          >
            <span style={{ marginRight: 6 }}>{icon}</span>
            {label}
          </button>
        ))}

        <div style={{ flex: 1 }} />

        <button
          type="button"
          onClick={() => {
            setActiveTab('Reference')
            requestAnimationFrame(() => {
              articleScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
            })
          }}
          aria-label="Open the Python reference guide"
          style={{
            border: `1px solid ${line}`,
            background: panel,
            color: ink,
            padding: '9px 14px',
            borderRadius: 9,
            cursor: 'pointer',
            fontSize: 12,
            fontWeight: 800,
            fontFamily: 'inherit',
          }}
        >
          Reference guide
        </button>
      </div>

      {showBackToTop && (
        <button
          type="button"
          aria-label="Back to top"
          onClick={() => {
            articleScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          style={{
            position: 'fixed',
            top: consoleOpen ? 30 : 'auto',
            bottom: consoleOpen ? 'auto' : 64,
            right: consoleOpen ? `${consolePanelWidth + 18}px` : 18,
            minWidth: 184,
            height: 38,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1002,
            border: `1px solid ${darkMode ? '#36564D' : '#D5E2DC'}`,
            background: darkMode ? '#172B26' : '#FFFFFF',
            color: darkMode ? '#D9EEE6' : '#24483D',
            borderRadius: 10,
            padding: '0 16px',
            cursor: 'pointer',
            fontSize: 12.5,
            fontWeight: 750,
            letterSpacing: '.01em',
            whiteSpace: 'nowrap',
            boxShadow: '0 5px 16px rgba(15, 35, 28, .12)',
            transition: 'right .48s cubic-bezier(.16,1,.3,1), top .24s ease, opacity .2s ease, background .18s ease, box-shadow .18s ease',
          }}
        >
          Back to top
        </button>
      )}

      {/* ONE HARBOR CONSOLE TOGGLE — the same button opens and closes the drawer */}
      <button
        type="button"
        aria-label={consoleOpen ? 'Hide Harbor Console' : 'Open Harbor Console'}
        data-harbor-console-toggle
        onClick={() => {
          setConsoleOpen((open) => !open)
          setPanelFocus('none')
        }}
        style={{
          position: 'fixed',
          top: consoleOpen ? 78 : 'auto',
          bottom: consoleOpen ? 'auto' : 18,
          right: consoleOpen ? `${consolePanelWidth + 18}px` : 18,
          minWidth: 184,
          height: 40,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1002,
          border: '1px solid #174D40',
          background: '#174D40',
          color: '#F4FBF8',
          borderRadius: 10,
          padding: '0 16px',
          cursor: 'pointer',
          fontSize: 12.5,
          fontWeight: 750,
          letterSpacing: '.01em',
          whiteSpace: 'nowrap',
          boxShadow: '0 6px 18px rgba(15, 55, 43, .2)',
          transition: 'right .48s cubic-bezier(.16,1,.3,1), top .24s ease, background .18s ease, box-shadow .18s ease',
        }}
      >
        {consoleOpen ? 'Hide Harbor Console' : 'Open Harbor Console'}
      </button>

      {/* THREE-CHANNEL LEARNING DECK */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns:
            `${curriculumNarrow ? 190 : curriculumWidth}px minmax(0, 1fr) ${consoleOpen ? `${consolePanelWidth}px` : '0px'}`,
          // Let the parent CSS grid determine this row's height. A percentage
          // height here can size the deck against the full viewport instead
          // of the remaining space beneath the header and toolbar.
          minHeight: 0,
          minWidth: 0,
          position: 'relative',
          overflow: 'hidden',
          boxSizing: 'border-box',
          transition: draggingPanel ? 'none' : 'grid-template-columns .48s cubic-bezier(.16,1,.3,1)',
        }}
        ref={deckRef}
      >
        {/* LEFT: CURRICULUM */}
        <aside
          style={{
            background: panel,
            borderRight: `1px solid ${line}`,
            display: 'flex',
            flexDirection: 'column',
            minWidth: 0,
            position: 'relative',
            height: '100%',
            minHeight: 0,
            overflow: 'hidden',
            fontSize: `${12 * curriculumFontScale}px`,
            fontWeight: curriculumFontWeight,
            zoom: curriculumFontScale,
            transformOrigin: 'left top',
          }}
        >
          <div
            style={{
              padding: '18px 16px 15px',
              borderBottom: `1px solid ${line}`,
            }}
          >
            <div
              style={{
                fontSize: 9.6,
                fontWeight: 900,
                letterSpacing: 1.5,
                color: sea,
                marginBottom: 5,
              }}
            >
              PYTHON
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: 5,
                marginBottom: 6,
              }}
            >
              <button
                type="button"
                title={curriculumNarrow ? 'Expand learning path' : 'Shrink learning path'}
                onClick={() => {
                  setPanelFocus('none')
                  setCurriculumNarrow((v) => !v)
                }}
                style={{
                  border: `1px solid ${line}`,
                  background: panel2,
                  color: muted,
                  borderRadius: '50%',
                  width: 24,
                  height: 22,
                  cursor: 'pointer',
                  fontSize: 14.4,
                  fontWeight: 800,
                }}
              >
                {curriculumNarrow ? '+' : '−'}
              </button>
              <button
                type="button"
                title={panelFocus === 'curriculum' ? 'Restore layout' : 'Maximize learning path'}
                onClick={() => {
                  setCurriculumNarrow(false)
                  setPanelFocus((v) => v === 'curriculum' ? 'none' : 'curriculum')
                }}
                style={{
                  border: `1px solid ${line}`,
                  background: panelFocus === 'curriculum' ? sea : panel2,
                  color: panelFocus === 'curriculum' ? '#fff' : muted,
                  borderRadius: 6,
                  width: 24,
                  height: 22,
                  cursor: 'pointer',
                  fontSize: 10.8,
                  fontWeight: 900,
                }}
              >
                {panelFocus === 'curriculum' ? '↙' : '□'}
              </button>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: 12,
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: 18,
                    lineHeight: 1.15,
                    fontWeight: 850,
                    color: ink,
                  }}
                >
                  Learning Path
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontSize: 10.8,
                    lineHeight: 1.45,
                    color: muted,
                  }}
                >
                  Learn. Build. Practice. Prove. — Explore in any order.
                </div>
              </div>

              <div
                style={{
                  minWidth: 48,
                  padding: '7px 6px',
                  borderRadius: 8,
                  border: `1px solid ${line}`,
                  background: panel2,
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    fontSize: 16.8,
                    lineHeight: 1,
                    fontWeight: 900,
                    color: ink,
                  }}
                >
                  {Math.min(solvedCount, curriculumLessons.length)}
                  <span style={{ color: muted, fontWeight: 600 }}>/{curriculumLessons.length}</span>
                </div>
                <div
                  style={{
                    marginTop: 4,
                    fontSize: 7.8,
                    letterSpacing: .8,
                    fontWeight: 800,
                    color: muted,
                  }}
                >
                  LESSONS CLEARED
                </div>
              </div>
            </div>

            <div style={{ marginTop: 14 }}>
              <div
                style={{
                  height: 5,
                  borderRadius: 99,
                  background: darkMode ? '#172B31' : '#E6ECE8',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${progress}%`,
                    height: '100%',
                    borderRadius: 99,
                    background: '#059669',
                    transition: 'width .25s ease',
                  }}
                />
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginTop: 6,
                  fontSize: 9,
                  color: muted,
                }}
              >
                <span>Overall progress</span>
                <strong style={{ color: sea }}>{progress}%</strong>
              </div>
            </div>
          </div>

          <div
            style={{
              flex: '1 1 auto',
              minHeight: 0,
              minWidth: 0,
              height: 'auto',
              overflowY: 'scroll',
              overflowX: 'hidden',
              overscrollBehaviorY: 'contain',
              overscrollBehaviorX: 'none',
              WebkitOverflowScrolling: 'touch',
              scrollbarGutter: 'stable both-edges',
              scrollbarWidth: 'thin',
              boxSizing: 'border-box',
              padding: '10px 10px 18px',
            }}
          >
            {(['BEGINNER', 'INTERMEDIATE', 'HARD'] as const).map((level) => {
              const lessons = curriculumLessons.filter(
                (lesson) => lesson.level === level,
              )

              const levelDescription =
                level === 'BEGINNER'
                  ? 'Build the mental model.'
                  : level === 'INTERMEDIATE'
                    ? 'Turn the fundamentals into reliable solutions.'
                    : 'Apply Python to larger and more demanding systems.'

              return (
                <section key={level} style={{ marginBottom: 16 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      justifyContent: 'space-between',
                      padding: '6px 6px 8px',
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontSize: 9.6,
                          letterSpacing: 1.1,
                          fontWeight: 900,
                          color:
                            level === 'BEGINNER'
                              ? sea
                              : level === 'INTERMEDIATE'
                                ? '#B36A18'
                                : '#B83A3A',
                        }}
                      >
                        {level}
                      </div>
                      <div
                        style={{
                          marginTop: 4,
                          fontSize: 9,
                          color: muted,
                        }}
                      >
                        {levelDescription}
                      </div>
                    </div>

                    <span
                      style={{
                        fontSize: 8.4,
                        color: muted,
                        fontWeight: 800,
                      }}
                    >
                      {String(lessons[0].number).padStart(2, '0')} —{' '}
                      {String(lessons[lessons.length - 1].number).padStart(2, '0')}
                    </span>
                  </div>

                  <div
                    style={{
                      position: 'relative',
                      paddingLeft: 13,
                    }}
                  >
                    <div
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        left: 2,
                        top: 8,
                        bottom: 8,
                        width: 1,
                        background: line,
                      }}
                    />
                    {lessons.map((lesson, index) => {
                      const active = selectedLessonNumber === lesson.number
                      const linkedProblem = lesson.problemId
                        ? problems.find((problem) => problem.id === lesson.problemId)
                        : undefined
                      const solved = linkedProblem
                        ? solvedIds.includes(linkedProblem.id)
                        : false

                      return (
                        <button
                          key={lesson.number}
                          type="button"
                          onClick={() => {
                            setSelectedLessonNumber(lesson.number)
                            setActiveTab('Learn')

                            if (linkedProblem) {
                              selectProblem(linkedProblem)
                            } else {
                              const generated = makeLessonProblem(lesson)
                              setSelected(generated)
                              setCode(generated.starterCode)
                              setOutput(
                                [
                                  'YOUR OUTPUT',
                                  'Press Shift + Enter to run your lesson experiment.',
                                ].join('\n'),
                              )
                              setActiveTab('Learn')
                            }
                          }}
                          style={{
                            width: '100%',
                            display: 'block',
                            textAlign: 'left',
                            border: 'none',
                            background: active ? seaSoft : 'transparent',
                            borderRadius: 8,
                            marginBottom: index === lessons.length - 1 ? 0 : 4,
                            padding: '10px 9px 10px 8px',
                            cursor: 'pointer',
                            color: ink,
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'flex-start',
                              gap: 9,
                            }}
                          >
                            <div
                              style={{
                                width: 28,
                                height: 28,
                                flex: '0 0 28px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderRadius: 6,
                                border: `1px solid ${active ? sea : line}`,
                                background: active ? panel : panel2,
                                color: solved ? sea : muted,
                                fontSize: 9,
                                fontWeight: 900,
                              }}
                            >
                              {solved ? '✓' : String(lesson.number).padStart(2, '0')}
                            </div>

                            <div style={{ minWidth: 0, flex: 1 }}>
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: 5,
                                }}
                              >
                                <span
                                  style={{
                                    fontSize: `${12 * curriculumFontScale}px`,
                                    lineHeight: 1.25,
                                    fontWeight: Math.min(950, curriculumFontWeight + 110),
                                  }}
                                >
                                  {lesson.title}
                                </span>

                                {active && (
                                  <span
                                    style={{
                                      fontSize: 6.6,
                                      letterSpacing: .7,
                                      color: sea,
                                      fontWeight: 900,
                                    }}
                                  >
                                    CURRENT
                                  </span>
                                )}
                              </div>

                              <div
                                style={{
                                  marginTop: 4,
                                  fontSize: `${9 * curriculumFontScale}px`,
                                  lineHeight: 1.35,
                                  color: muted,
                                  fontWeight: curriculumFontScale >= 1 ? 550 : 450,
                                }}
                              >
                                {lesson.focus}
                              </div>

                              <div
                                style={{
                                  marginTop: 6,
                                  fontSize: 7,
                                  letterSpacing: .9,
                                  textTransform: 'uppercase',
                                  fontWeight: 850,
                                  color: active ? sea : muted,
                                }}
                              >
                                {lesson.problemId ? 'Guided concept' : 'Concept lesson'}
                              </div>

                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: 5,
                                  marginTop: 8,
                                  flexWrap: 'wrap',
                                }}
                              >
                                {['Learn', 'Playground', 'Exercise', 'Quiz'].map(
                                  (stage, stageIndex) => (
                                    <span
                                      key={stage}
                                      style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: 5,
                                      }}
                                    >
                                      <span
                                        style={{
                                          fontSize: `${7.8 * curriculumFontScale}px`,
                                          color: stageIndex === 0 ? ink : muted,
                                          fontWeight:
                                            stageIndex === 0
                                              ? Math.min(950, curriculumFontWeight + 60)
                                              : Math.max(500, curriculumFontWeight - 80),
                                        }}
                                      >
                                        {stage}
                                      </span>
                                      {stageIndex < 3 && (
                                        <span
                                          style={{
                                            color: line,
                                            fontSize: 7.2,
                                          }}
                                        >
                                          /
                                        </span>
                                      )}
                                    </span>
                                  ),
                                )}
                              </div>
                            </div>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </section>
              )
            })}
          </div>
        </aside>

        <div
          role="separator"
          aria-orientation="vertical"
          aria-label="Drag to resize Learning Path"
          title="Drag to resize Learning Path"
          onPointerDown={(event) => beginPanelDrag('curriculum', event)}
          style={{
            position: 'absolute',
            zIndex: 100,
            top: 0,
            bottom: 0,
            left: `${curriculumNarrow ? 190 : curriculumWidth}px`,
            width: 10,
            transform: 'translateX(-50%)',
            cursor: 'col-resize',
            touchAction: 'none',
            background: 'transparent',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: 2,
              height: 48,
              transform: 'translate(-50%, -50%)',
              borderRadius: 99,
              background: draggingPanel === 'curriculum' ? sea : line,
              opacity: draggingPanel === 'curriculum' ? 1 : .65,
              pointerEvents: 'none',
            }}
          />
        </div>

        {/* CENTER: LEARNING CONTENT */}
        <main
          ref={articleScrollRef}
          style={{
            minWidth: 0,
            minHeight: 0,
            height: '100%',
            maxHeight: '100%',
            overflowY: 'scroll',
            overflowX: 'hidden',
            overscrollBehaviorY: 'contain',
            overscrollBehaviorX: 'none',
            WebkitOverflowScrolling: 'touch',
            scrollbarGutter: 'stable both-edges',
            scrollbarWidth: 'thin',
            boxSizing: 'border-box',
            background: bg,
          }}
        >
          <div style={{ maxWidth: 850, margin: '0 auto', padding: '30px 30px 110px' }}>
            {(() => {
              const currentLesson =
                curriculumLessons.find((lesson) => lesson.number === selectedLessonNumber) ??
                curriculumLessons[0]

              const levelLabel =
                currentLesson.level === 'BEGINNER'
                  ? 'Beginner'
                  : currentLesson.level === 'INTERMEDIATE'
                    ? 'Intermediate'
                    : 'Advanced'

              return (
                <>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      color: muted,
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: '.4px',
                      marginBottom: 15,
                    }}
                  >
                    <span>PYTHON</span>
                    <span>›</span>
                    <span>{getLessonTrack(currentLesson.number)}</span>
                    <span>›</span>
                    <span style={{ color: sea }}>
                      LESSON {String(currentLesson.number).padStart(2, '0')}
                    </span>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 20,
                      alignItems: 'flex-start',
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontSize: 10.8,
                          fontWeight: 900,
                          letterSpacing: '.14em',
                          color: sea,
                          textTransform: 'uppercase',
                          marginBottom: 7,
                        }}
                      >
                        {String(currentLesson.number).padStart(2, '0')} · {currentLesson.level}
                      </div>

                      <h1
                        style={{
                          margin: 0,
                          fontSize: 37.2,
                          lineHeight: 1.12,
                          letterSpacing: '-1.2px',
                        }}
                      >
                        {currentLesson.title}
                      </h1>

                      <p
                        style={{
                          margin: '12px 0 0',
                          color: muted,
                          fontSize: 15.6,
                          lineHeight: 1.75,
                          maxWidth: 700,
                        }}
                      >
                        {currentLesson.focus}
                      </p>
                    </div>

                    <span
                      style={{
                        flexShrink: 0,
                        border: `1px solid ${
                          currentLesson.level === 'BEGINNER'
                            ? '#16A34A'
                            : currentLesson.level === 'INTERMEDIATE'
                              ? '#B36A18'
                              : '#B83A3A'
                        }`,
                        color:
                          currentLesson.level === 'BEGINNER'
                            ? '#16A34A'
                            : currentLesson.level === 'INTERMEDIATE'
                              ? '#B36A18'
                              : '#B83A3A',
                        padding: '6px 9px',
                        borderRadius: 99,
                        fontSize: 10.8,
                        fontWeight: 800,
                      }}
                    >
                      {levelLabel}
                    </span>
                  </div>
                </>
              )
            })()}

            {activeTab === 'Learn' && (
              <>
                <section style={{ marginTop: 25, padding: 20, border: `1px solid ${line}`, borderRadius: 14, background: panel }}>
                  <div style={{ fontSize: 10.8, fontWeight: 900, letterSpacing: '.14em', color: sea, textTransform: 'uppercase' }}>
                    WHY THIS EXISTS
                  </div>
                  <h2 style={{ margin: '8px 0 10px', fontSize: 22.8 }}>
                    {teachingGuide[selectedLessonNumber]?.question}
                  </h2>
                  <p style={{ margin: 0, color: muted, fontSize: 15.6, lineHeight: 1.85 }}>
                    {teachingGuide[selectedLessonNumber]?.why}
                  </p>
                  {teachingGuide[selectedLessonNumber]?.opening && (
                    <div style={{ marginTop: 14, padding: 15, borderRadius: 11, background: darkMode ? '#10231F' : '#F0F7F4', color: muted, fontSize: 15.6, lineHeight: 1.9 }}>
                      {teachingGuide[selectedLessonNumber]?.opening}
                    </div>
                  )}
                </section>

                <section style={{ marginTop: 14 }}>
                  <div style={{ fontSize: 10.8, fontWeight: 900, letterSpacing: '.14em', color: sea, textTransform: 'uppercase', marginBottom: 10 }}>
                    DEEP DIVE · READ IT LIKE A STORY
                  </div>
                  <div style={{ display: 'grid', gap: 10 }}>
                    {(teachingGuide[selectedLessonNumber]?.deepDive ?? []).map((chapter, i) => (
                      <section key={chapter.title} style={{ padding: '6px 0 24px', borderBottom: `1px solid ${line}` }}>
                        <h3 style={{ margin: '8px 0 13px', fontSize: 21.6, lineHeight: 1.35, color: ink }}>
                          {chapter.title}
                        </h3>
                        <div style={{ color: muted, fontSize: 14.4, lineHeight: 1.85 }}>
                          <p style={{ margin: '0 0 13px' }}>{chapter.body}</p>
                          {chapter.code && (
                            <>
                            <pre style={{ margin: '0 0 13px', padding: 14, borderRadius: 10, overflowX: 'auto', background: editor, color: '#D5EAE1', fontSize: 14.4, lineHeight: 1.75 }}>
                              {chapter.code}
                            </pre>
                            <button
                              type="button"
                              onClick={() => {
                                openHarborConsoleWithCode(chapter.code!)
                              }}
                              style={{
                                margin: '-3px 0 13px',
                                border: `1px solid ${line}`,
                                borderRadius: 8,
                                padding: '7px 10px',
                                background: panel2,
                                color: ink,
                                cursor: 'pointer',
                                fontSize: 12,
                                fontWeight: 800,
                              }}
                            >
                              Open in Harbor Console →
                            </button>
                            </>
                          )}
                          {chapter.breakdown && (
                            <div style={{ display: 'grid', gap: 7, marginBottom: 13 }}>
                              {chapter.breakdown.map((part) => (
                                <div key={part.part} style={{ padding: '9px 11px', borderRadius: 9, background: darkMode ? '#0E2027' : '#F6F9F7' }}>
                                  <strong style={{ color: ink }}>{part.part}</strong>
                                  <span style={{ marginLeft: 7 }}>{part.meaning}</span>
                                </div>
                              ))}
                            </div>
                          )}
                          {chapter.whatPythonDoes && (
                            <div style={{ padding: 12, borderRadius: 10, background: darkMode ? '#10231F' : '#F0F7F4', marginBottom: 10 }}>
                              <strong style={{ color: sea }}>WHAT PYTHON DOES</strong>
                              <div style={{ marginTop: 5 }}>{chapter.whatPythonDoes}</div>
                            </div>
                          )}
                          {chapter.tryIt && (
                            <div style={{ padding: 12, borderRadius: 10, border: `1px dashed ${line}` }}>
                              <strong style={{ color: ink }}>TRY IT:</strong> {chapter.tryIt}
                            </div>
                          )}
                        </div>
                      </section>
                    ))}
                  </div>
                </section>

                <section style={{ marginTop: 14, padding: 20, border: `1px solid ${line}`, borderRadius: 14, background: panel }}>
                  <div style={{ fontSize: 10.8, fontWeight: 900, letterSpacing: '.14em', color: sea, textTransform: 'uppercase' }}>
                    WALK THROUGH IT
                  </div>
                  <div style={{ marginTop: 12, display: 'grid', gap: 10 }}>
                    {teachingGuide[selectedLessonNumber]?.steps.map((step, i) => (
                      <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                        <span style={{ minWidth: 25, height: 25, borderRadius: 8, display: 'grid', placeItems: 'center', background: seaSoft, color: sea, fontSize: 12, fontWeight: 900 }}>
                          {i + 1}
                        </span>
                        <p style={{ margin: 0, color: muted, fontSize: 14.4, lineHeight: 1.75 }}>{step}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <section style={{ marginTop: 14, padding: 20, border: `1px solid ${line}`, borderRadius: 14, background: panel }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <strong style={{ fontSize: 14.4 }}>See the idea in code</strong>
                    <span style={{ color: muted, fontSize: 10.8 }}>READ BEFORE RUNNING</span>
                  </div>
                  <pre style={{ margin: 0, padding: 16, borderRadius: 11, background: editor, color: '#D5EAE1', overflow: 'auto', fontSize: 14.4, lineHeight: 1.75 }}>
                    {teachingGuide[selectedLessonNumber]?.code}
                  </pre>
                  <div style={{ marginTop: 13, padding: 13, borderRadius: 10, background: darkMode ? '#10231F' : '#F0F7F4' }}>
                    <div style={{ fontSize: 10.8, fontWeight: 900, color: sea, letterSpacing: '.1em' }}>WHAT PYTHON DOES</div>
                    <p style={{ margin: '7px 0 0', color: muted, fontSize: 14.4, lineHeight: 1.75 }}>
                      {teachingGuide[selectedLessonNumber]?.whatPythonDoes}
                    </p>
                  </div>
                </section>
              <section style={{ marginTop: 16, padding: 20, border: `1px solid ${line}`, borderRadius: 14, background: panel }}>
                <div style={{ fontSize: 10.8, fontWeight: 900, color: sea, letterSpacing: '.14em', textTransform: 'uppercase' }}>
                  EXPERIMENT
                </div>
                <h3 style={{ margin: '8px 0 6px', fontSize: 19.2 }}>
                  See the execution order
                </h3>
                <p style={{ margin: 0, color: muted, fontSize: 13.2, lineHeight: 1.7 }}>
                  Run the code once. Predict the output order before running it again. Then change one thing at a time.
                  The goal is to observe cause and effect rather than copy an answer.
                </p>
                <pre style={{ marginTop: 14, padding: 14, borderRadius: 10, overflowX: 'auto', background: darkMode ? '#0B1110' : '#F5F7F6', fontSize: 14.4, lineHeight: 1.7 }}>
{`print("SYSTEM CHECK")
print(42)
print("42")`}
                </pre>
              </section>

              <section style={{ marginTop: 16, padding: 20, border: `1px solid ${line}`, borderRadius: 14, background: panel }}>
                <div style={{ fontSize: 10.8, fontWeight: 900, color: sea, letterSpacing: '.14em', textTransform: 'uppercase' }}>
                  BREAK IT ON PURPOSE
                </div>
                <h3 style={{ margin: '8px 0 6px', fontSize: 19.2 }}>
                  What happens when Python cannot finish reading your instruction?
                </h3>
                <p style={{ margin: 0, color: muted, fontSize: 13.2, lineHeight: 1.7 }}>
                  Predict first. Then run this deliberately broken line and read the error instead of treating it as a punishment.
                </p>
                <pre style={{ marginTop: 14, padding: 14, borderRadius: 10, overflowX: 'auto', background: darkMode ? '#0B1110' : '#F5F7F6', fontSize: 14.4, lineHeight: 1.7 }}>
{`print("Harbor online)`}
                </pre>
                <p style={{ margin: '12px 0 0', color: muted, fontSize: 13.2, lineHeight: 1.7 }}>
                  The opening quotation mark starts a string, but no closing quotation mark ends it. Python reaches the end of the instruction while still looking for that closing mark.
                </p>
              </section>

              
              
<LessonPredictionPanel
                data={teachingGuide[selectedLessonNumber]?.prediction}
                choice={lessonPrediction}
                onChoose={(value) => setLessonPrediction(value)}
                darkMode={darkMode}
                panel={panel}
                line={line}
                muted={muted}
                sea={sea}
              />
              <section style={{ marginTop: 16, padding: 20, border: `1px solid ${line}`, borderRadius: 14, background: panel }}>
                <div style={{ fontSize: 10.8, fontWeight: 900, color: sea, letterSpacing: '.14em', textTransform: 'uppercase' }}>
                  WHY VARIABLES WILL MATTER
                </div>
                <h3 style={{ margin: '8px 0 6px', fontSize: 19.2 }}>A new problem is about to appear</h3>
                <p style={{ margin: 0, color: muted, fontSize: 13.2, lineHeight: 1.7 }}>
                  Imagine writing <strong>print("Aurora")</strong> twenty times. What if the vessel's name changes tomorrow?
                  You can write the value repeatedly, but repeating important data makes a program harder to change.
                  Lesson 02 solves that problem by giving values names.
                </p>
              </section>

              <div
                 id="learn-navigation-footer"
                 data-navigation-footer="true"
                style={{
                  display: 'flex',
                  justifyContent: 'flex-start',
                  marginTop: 34,
                  paddingTop: 22,
                           paddingBottom: 20,
                  borderTop: `1px solid ${line}`,
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('Examples')
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                  style={{
                    border: 'none',
                    borderRadius: 10,
                    padding: '13px 20px',
                    background: '#059669',
                    color: '#fff',
                    cursor: 'pointer',
                    fontSize: 14,
                    fontWeight: 900,
                    letterSpacing: '.02em',
                    boxShadow: '0 6px 18px rgba(8, 111, 94, .18)',
                  }}
                >
                  Move To Examples →
                </button>
</div>

              </>
            )}

            {activeTab === 'Examples' && (
              <section style={{ marginTop: 25 }}>
                <div style={{ fontSize: 10.8, fontWeight: 900, letterSpacing: '.14em', color: sea, textTransform: 'uppercase' }}>
                  EXAMPLES · 20 WAYS TO SEE THE IDEA
                </div>
                <h2 style={{ margin: '8px 0 7px', fontSize: 24 }}>
                  Explore the concept through examples
                </h2>
                <p style={{ color: muted, fontSize: 14.4, lineHeight: 1.8, margin: 0, maxWidth: 760 }}>
                  Do not treat these as code to copy. Read the explanation, predict what Python will do,
                  then open any example in Harbor Console and change one thing.
                </p>

                <div style={{ display: 'grid', gap: 16, marginTop: 20 }}>
                  {(teachingGuide[selectedLessonNumber]?.examples ?? []).map((item, i) => {
                    const hints = item.guidedHints?.length
                      ? item.guidedHints
                      : item.hint
                        ? [item.hint]
                        : []
                    const hintKey = `${selectedLessonNumber}-example-${i}`
                    const revealedCount = revealedHints[hintKey] ?? 0

                    return (
                    <section
                      key={`${selectedLessonNumber}-example-${i}`}
                      style={{
                        padding: 20,
                        border: `1px solid ${line}`,
                        borderRadius: 14,
                        background: panel,
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 9 }}>
                        <span
                          style={{
                            minWidth: 27,
                            height: 27,
                            borderRadius: 8,
                            display: 'grid',
                            placeItems: 'center',
                            background: seaSoft,
                            color: sea,
                            fontSize: 12,
                            fontWeight: 900,
                          }}
                        >
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <h3 style={{ margin: 0, fontSize: 19.2, lineHeight: 1.35 }}>
                          {item.title}
                        </h3>
                      </div>

                      <p style={{ margin: '0 0 12px', color: muted, fontSize: 13.2, lineHeight: 1.75 }}>
                        {item.explanation}
                      </p>

                      <pre
                        style={{
                          margin: 0,
                          padding: 14,
                          borderRadius: 10,
                          overflowX: 'auto',
                          background: editor,
                          color: '#D5EAE1',
                          fontSize: 14.4,
                          lineHeight: 1.7,
                        }}
                      >
                        {item.code}
                      </pre>

                      <div style={{ marginTop: 14, padding: 14, border: `1px solid ${line}`, borderRadius: 11, background: darkMode ? '#0B1916' : '#F8FBF9' }}>
                        <div style={{ fontSize: 10.8, fontWeight: 900, letterSpacing: '.12em', color: sea, textTransform: 'uppercase' }}>
                          TRY IT YOURSELF · PREDICT → RUN → COMPARE
                        </div>
                        <p style={{ margin: '7px 0 10px', color: muted, fontSize: 12.8, lineHeight: 1.65 }}>
                          First predict what the code will display. Then change the code if you like and run your version. Your prediction is compared with the actual output.
                        </p>
                        <label htmlFor={`${hintKey}-prediction`} style={{ display: 'block', marginBottom: 6, color: ink, fontSize: 12, fontWeight: 800 }}>
                          My predicted output
                        </label>
                        <textarea
                          id={`${hintKey}-prediction`}
                          value={examplePredictions[hintKey] ?? ''}
                          onChange={(event) => setExamplePredictions((current) => ({ ...current, [hintKey]: event.target.value }))}
                          placeholder={'Write what you think Python will display...'}
                          rows={2}
                          style={{ width: '100%', boxSizing: 'border-box', resize: 'vertical', border: `1px solid ${line}`, borderRadius: 8, padding: 10, background: panel, color: ink, font: '13px/1.6 ui-monospace, SFMono-Regular, Consolas, monospace' }}
                        />
                        <label htmlFor={`${hintKey}-code`} style={{ display: 'block', margin: '11px 0 6px', color: ink, fontSize: 12, fontWeight: 800 }}>
                          Experiment with the code
                        </label>
                        <textarea
                          id={`${hintKey}-code`}
                          value={exampleCodeDrafts[hintKey] ?? item.code}
                          onChange={(event) => {
                            setExampleCodeDrafts((current) => ({ ...current, [hintKey]: event.target.value }))
                            setExampleRuns((current) => { const next = { ...current }; delete next[hintKey]; return next })
                          }}
                          rows={Math.max(3, Math.min(8, item.code.split('\n').length + 1))}
                          spellCheck={false}
                          style={{ width: '100%', boxSizing: 'border-box', resize: 'vertical', border: `1px solid ${line}`, borderRadius: 8, padding: 11, background: editor, color: '#D5EAE1', font: '13px/1.7 ui-monospace, SFMono-Regular, Consolas, monospace' }}
                        />
                        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginTop: 10 }}>
                          <button
                            type="button"
                            disabled={Boolean(exampleRunning[hintKey])}
                            onClick={async () => {
                              const sourceCode = exampleCodeDrafts[hintKey] ?? item.code
                              setExampleRunning((current) => ({ ...current, [hintKey]: true }))
                              try {
                                const result = await executePythonInWorker(sourceCode)
                                const actualOutput = result?.text ?? (result?.error ? String(result.error) : '') ?? ''
                                const failed = result?.success === false || result?.type === 'error'
                                const prediction = examplePredictions[hintKey] ?? ''
                                const normalize = (value: string) => value.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim()
                                setExampleRuns((current) => ({
                                  ...current,
                                  [hintKey]: { status: failed ? 'error' : 'success', output: actualOutput, predictionMatched: !failed && prediction.trim().length > 0 ? normalize(prediction) === normalize(actualOutput) : undefined },
                                }))
                              } catch (error) {
                                setExampleRuns((current) => ({ ...current, [hintKey]: { status: 'error', output: error instanceof Error ? error.message : String(error) } }))
                              } finally {
                                setExampleRunning((current) => ({ ...current, [hintKey]: false }))
                              }
                            }}
                            style={{ border: 'none', borderRadius: 8, padding: '9px 13px', background: sea, color: '#fff', cursor: exampleRunning[hintKey] ? 'wait' : 'pointer', fontSize: 12, fontWeight: 900, opacity: exampleRunning[hintKey] ? .7 : 1 }}
                          >
                            {exampleRunning[hintKey] ? 'Running Python…' : 'Run my example'}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setExampleCodeDrafts((current) => ({ ...current, [hintKey]: item.code }))
                              setExamplePredictions((current) => ({ ...current, [hintKey]: '' }))
                              setExampleRuns((current) => { const next = { ...current }; delete next[hintKey]; return next })
                            }}
                            style={{ border: `1px solid ${line}`, borderRadius: 8, padding: '8px 11px', background: panel2, color: ink, cursor: 'pointer', fontSize: 11.5, fontWeight: 800 }}
                          >
                            Reset example
                          </button>
                        </div>
                        {exampleRuns[hintKey] && (
                          <div style={{ marginTop: 12, padding: 11, borderRadius: 9, border: `1px solid ${exampleRuns[hintKey].status === 'success' ? line : '#C94A42'}`, background: darkMode ? '#10231F' : '#F0F7F4' }}>
                            <div style={{ color: exampleRuns[hintKey].status === 'success' ? sea : '#C94A42', fontSize: 12, fontWeight: 900 }}>
                              {exampleRuns[hintKey].status === 'error' ? 'Python reported an error' : exampleRuns[hintKey].predictionMatched === undefined ? 'Python finished · add a prediction to compare' : exampleRuns[hintKey].predictionMatched ? 'Your prediction matches the output' : 'Your prediction is different — compare carefully'}
                            </div>
                            <div style={{ marginTop: 7, color: muted, fontSize: 11.5, fontWeight: 800 }}>ACTUAL OUTPUT</div>
                            <pre style={{ margin: '5px 0 0', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', color: ink, font: '13px/1.65 ui-monospace, SFMono-Regular, Consolas, monospace' }}>{exampleRuns[hintKey].output || '(no output)'}</pre>
                          </div>
                        )}
                      </div>

                      {item.whatPythonDoes && (
                        <div style={{ marginTop: 11, padding: 11, borderRadius: 9, background: darkMode ? '#10231F' : '#F0F7F4' }}>
                          <strong style={{ color: sea }}>What Python does:</strong>
                          <span style={{ color: muted }}> {item.whatPythonDoes}</span>
                        </div>
                      )}

                      {item.tryIt && (
                        <div style={{ marginTop: 9, color: muted, fontSize: 13.2, lineHeight: 1.7 }}>
                          <strong style={{ color: ink }}>Try it:</strong> {item.tryIt}
                        </div>
                      )}

                      {hints.length > 0 && (
                        <div style={{ marginTop: 13, padding: 12, borderRadius: 10, border: `1px solid ${line}`, background: darkMode ? '#10231F' : '#F4F8F6' }}>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                            <strong style={{ color: sea, fontSize: 12.5 }}>Guided hint {revealedCount > 0 ? `${revealedCount} of ${hints.length}` : ''}</strong>
                            <button
                              type="button"
                              onClick={() => revealNextHint(hintKey, hints.length)}
                              disabled={revealedCount >= hints.length}
                              style={{ border: `1px solid ${line}`, borderRadius: 8, padding: '7px 10px', background: panel2, color: revealedCount >= hints.length ? muted : ink, cursor: revealedCount >= hints.length ? 'default' : 'pointer', fontSize: 11.5, fontWeight: 800 }}
                            >
                              {revealedCount === 0 ? 'Show hint 1' : revealedCount < hints.length ? `Show hint ${revealedCount + 1}` : 'All hints revealed'}
                            </button>
                          </div>
                          {revealedCount > 0 && (
                            <ol style={{ margin: '10px 0 0', paddingLeft: 20, color: muted, fontSize: 13, lineHeight: 1.75 }}>
                              {hints.slice(0, revealedCount).map((hint, hintIndex) => (
                                <li key={`${hintKey}-hint-${hintIndex}`} style={{ marginTop: hintIndex === 0 ? 0 : 6 }}>{hint}</li>
                              ))}
                            </ol>
                          )}
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          setCode(item.code)
                          setConsoleOpen(true)
                          setPanelFocus('none')
                        }}
                        style={{
                          marginTop: 12,
                          border: `1px solid ${line}`,
                          borderRadius: 8,
                          padding: '8px 11px',
                          background: panel2,
                          color: ink,
                          cursor: 'pointer',
                          fontSize: 12,
                          fontWeight: 800,
                        }}
                      >
                        Open in Harbor Console →
                      </button>
                    </section>
                    )
                  })}
                </div>

                <div
                 id="examples-navigation-footer"
                 data-navigation-footer="true"
                  style={{
                    display: 'flex',
                    justifyContent: 'flex-start',
                    marginTop: 28,
                    paddingTop: 20,
                           paddingBottom: 20,
                    borderTop: `1px solid ${line}`,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('Exercises')
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    style={{
                    border: 'none',
                    borderRadius: 10,
                    padding: '13px 20px',
                    background: '#059669',
                    color: '#fff',
                    cursor: 'pointer',
                    fontSize: 14,
                    fontWeight: 900,
                    letterSpacing: '.02em',
                    boxShadow: '0 6px 18px rgba(8, 111, 94, .18)',
                  }}
                  >
                    Move To Exercises →
                  </button>
                </div>
              </section>
            )}

            {activeTab === 'Playground' && (
              <section style={{ marginTop: 25 }}>
                <h2 style={{ fontSize: 21.6, marginBottom: 7 }}>Playground · Predict → Run → Change → Explain</h2>
                <p style={{ color: muted, fontSize: 14.4, lineHeight: 1.75 }}>
                  These are experiments, not demonstrations to copy. Read the goal, predict what Python will do,
                  run the code in Harbor Console, change exactly one thing, and explain what changed.
                </p>
                <div style={{ display: 'grid', gap: 12, marginTop: 16 }}>
                  {(teachingGuide[selectedLessonNumber]?.playgrounds ?? []).map((item, i) => (
                    <section key={item.title} style={{ padding: '6px 0 24px', borderBottom: `1px solid ${line}` }}>
                      <h3 style={{ margin: '8px 0 13px', fontSize: 19.2, lineHeight: 1.4, color: ink }}>
                        {item.title}
                      </h3>
                      <div style={{ color: muted, fontSize: 13.2, lineHeight: 1.75 }}>
                        <p style={{ margin: '0 0 10px' }}><strong style={{ color: ink }}>Goal:</strong> {item.goal}</p>
                        <pre style={{ margin: 0, padding: 13, borderRadius: 9, overflowX: 'auto', background: editor, color: '#D5EAE1', fontSize: 14.4 }}>{item.code}</pre>
                        <div style={{ marginTop: 10 }}><strong style={{ color: ink }}>Predict:</strong> {item.predict}</div>
                        <div style={{ marginTop: 7 }}><strong style={{ color: ink }}>Change:</strong> {item.change}</div>
                        <div style={{ marginTop: 7, padding: 10, borderRadius: 9, background: darkMode ? '#10231F' : '#F0F7F4' }}>
                          <strong style={{ color: sea }}>Notice:</strong> {item.notice}
                        </div>
                        <button
                          type="button"
                          onClick={() => openHarborConsoleWithCode(item.code)}
                          style={{ marginTop: 11, border: `1px solid ${line}`, borderRadius: 8, padding: '7px 10px', background: panel2, color: ink, cursor: 'pointer', fontSize: 12, fontWeight: 800 }}
                        >
                          Load into Harbor Console
                        </button>
                      </div>
                    </section>
                  ))}
                </div>
              </section>
            )}

            {activeTab === 'Exercises' && (
              <section style={{ marginTop: 25 }}>
                <div style={{ fontSize: 10.8, fontWeight: 900, letterSpacing: '.14em', color: sea, textTransform: 'uppercase' }}>
                  EXERCISES · 20 CHALLENGES
                </div>
                <h2 style={{ fontSize: 24, margin: '8px 0 7px' }}>Your turn · Write, run, grade</h2>
                <p style={{ color: muted, fontSize: 14.4, lineHeight: 1.8, margin: 0, maxWidth: 780 }}>
                  Open an exercise in Harbor Console, write your own solution, run it, then press
                  <strong> Grade My Code</strong>. Grading checks the actual Python output and, for
                  Lesson 2, verifies the required variable names and final values. Equivalent valid
                  implementations can pass when they meet the same requirements.
                </p>

                {(() => {
                  const lessonExercises = teachingGuide[selectedLessonNumber]?.exercises ?? []
                  const totalPoints = lessonExercises.reduce(
                    (sum, item) => sum + (item.points ?? 5),
                    0
                  )
                  const earnedPoints = lessonExercises.reduce(
                    (sum, item, index) =>
                      sum + (exerciseResults[`${selectedLessonNumber}-${index}`]?.earned ?? 0),
                    0
                  )
                  const gradedCount = lessonExercises.filter(
                    (_, index) => Boolean(exerciseResults[`${selectedLessonNumber}-${index}`])
                  ).length

                  return (
                    <>
                      <div
                        style={{
                          marginTop: 18,
                          padding: 16,
                          border: `1px solid ${line}`,
                          borderRadius: 13,
                          background: panel,
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 16,
                          flexWrap: 'wrap',
                        }}
                      >
                        <div>
                          <div style={{ fontSize: 10.8, fontWeight: 900, color: sea, letterSpacing: '.12em', textTransform: 'uppercase' }}>
                            LESSON EXERCISE SCORE
                          </div>
                          <div style={{ marginTop: 5, fontSize: 21.6, fontWeight: 900 }}>
                            {earnedPoints} / {totalPoints}
                          </div>
                        </div>
                        <div style={{ color: muted, fontSize: 13.2 }}>
                          {gradedCount} / {lessonExercises.length} exercises graded
                        </div>
                      </div>

                      <div style={{ display: 'grid', gap: 16, marginTop: 18 }}>
                        {lessonExercises.map((item, i) => {
                          const exerciseKey = `${selectedLessonNumber}-${i}`
                          const result = exerciseResults[exerciseKey]
                          const requiresReflection =
                            selectedLessonNumber === 2 && (i === 6 || i === 19)
                          const reflection = exerciseExplanations[exerciseKey] ?? ''
                          const hints = item.guidedHints?.length
                            ? item.guidedHints
                            : item.hint
                              ? [item.hint]
                              : []
                          const hintKey = `${selectedLessonNumber}-exercise-${i}`
                          const revealedCount = revealedHints[hintKey] ?? 0

                          return (
                            <section
                              key={`${selectedLessonNumber}-exercise-${i}`}
                              style={{
                                padding: 20,
                                border: `1px solid ${
                                  result?.status === 'correct'
                                    ? '#55A982'
                                    : result?.status === 'incorrect' || result?.status === 'error'
                                      ? '#C94A42'
                                      : line
                                }`,
                                borderRadius: 14,
                                background: panel,
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                <span
                                  style={{
                                    minWidth: 29,
                                    height: 29,
                                    borderRadius: 8,
                                    display: 'grid',
                                    placeItems: 'center',
                                    background: seaSoft,
                                    color: sea,
                                    fontSize: 12,
                                    fontWeight: 900,
                                  }}
                                >
                                  {String(i + 1).padStart(2, '0')}
                                </span>
                                <h3 style={{ margin: 0, fontSize: 19.2, lineHeight: 1.4, color: ink }}>
                                  {item.title}
                                </h3>
                                <span style={{ marginLeft: 'auto', color: muted, fontSize: 10.8, fontWeight: 900 }}>
                                  {item.points} PTS
                                </span>
                              </div>

                              <p style={{ margin: '13px 0 10px', color: ink, fontSize: 14.4, fontWeight: 750, lineHeight: 1.75 }}>
                                {item.prompt}
                              </p>

                              {hints.length > 0 && (
                                <div style={{ marginTop: 12, padding: 12, borderRadius: 10, border: `1px solid ${line}`, background: darkMode ? '#10231F' : '#F4F8F6' }}>
                                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                                    <strong style={{ color: sea, fontSize: 12.5 }}>Guided hint {revealedCount > 0 ? `${revealedCount} of ${hints.length}` : ''}</strong>
                                    <button
                                      type="button"
                                      onClick={() => revealNextHint(hintKey, hints.length)}
                                      disabled={revealedCount >= hints.length}
                                      style={{ border: `1px solid ${line}`, borderRadius: 8, padding: '7px 10px', background: panel2, color: revealedCount >= hints.length ? muted : ink, cursor: revealedCount >= hints.length ? 'default' : 'pointer', fontSize: 11.5, fontWeight: 800 }}
                                    >
                                      {revealedCount === 0 ? 'Show hint 1' : revealedCount < hints.length ? `Show hint ${revealedCount + 1}` : 'All hints revealed'}
                                    </button>
                                  </div>
                                  {revealedCount > 0 && (
                                    <ol style={{ margin: '10px 0 0', paddingLeft: 20, color: muted, fontSize: 13, lineHeight: 1.75 }}>
                                      {hints.slice(0, revealedCount).map((hint, hintIndex) => (
                                        <li key={`${hintKey}-hint-${hintIndex}`} style={{ marginTop: hintIndex === 0 ? 0 : 6 }}>{hint}</li>
                                      ))}
                                    </ol>
                                  )}
                                </div>
                              )}

                              {requiresReflection && (
                                <div style={{ marginTop: 14 }}>
                                  <label
                                    htmlFor={`exercise-explanation-${selectedLessonNumber}-${i}`}
                                    style={{
                                      display: 'block',
                                      marginBottom: 7,
                                      color: ink,
                                      fontSize: 12.5,
                                      fontWeight: 850,
                                    }}
                                  >
                                    {i === 6
                                      ? 'Your explanation · Why is borrowed_books clearer than x?'
                                      : 'Your explanation · What does each variable store, and why must total_cost be recalculated?'}
                                  </label>
                                  <textarea
                                    id={`exercise-explanation-${selectedLessonNumber}-${i}`}
                                    value={reflection}
                                    onChange={(event) => {
                                      setExerciseExplanations((current) => ({
                                        ...current,
                                        [exerciseKey]: event.target.value,
                                      }))
                                    }}
                                    placeholder={
                                      i === 6
                                        ? 'Explain what the name borrowed_books tells a reader that x does not...'
                                        : 'Explain vessel_name, ticket_price, ticket_count, booking_status, and total_cost...'
                                    }
                                    rows={4}
                                    style={{
                                      display: 'block',
                                      width: '100%',
                                      boxSizing: 'border-box',
                                      resize: 'vertical',
                                      padding: 12,
                                      border: `1px solid ${line}`,
                                      borderRadius: 9,
                                      background: panel2,
                                      color: ink,
                                      font: 'inherit',
                                      fontSize: 13,
                                      lineHeight: 1.65,
                                    }}
                                  />
                                  <div style={{ marginTop: 6, color: muted, fontSize: 11.5, lineHeight: 1.55 }}>
                                    A written response is required before grading. HackersHarbor checks that it is provided; it does not automatically score the explanation's meaning.
                                  </div>
                                </div>
                              )}

                              <div style={{ marginTop: 12, color: muted, fontSize: 12, lineHeight: 1.6 }}>
                                Expected output stays hidden until you grade your solution.
                              </div>

                              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 13 }}>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setCode(item.starterCode ?? '# Write your solution below\n')
                                    setConsoleOpen(true)
                                    setPanelFocus('none')
                                  }}
                                  style={{
                                    border: `1px solid ${line}`,
                                    borderRadius: 8,
                                    padding: '8px 11px',
                                    background: panel2,
                                    color: ink,
                                    cursor: 'pointer',
                                    fontSize: 12,
                                    fontWeight: 800,
                                  }}
                                >
                                  Open in Harbor Console →
                                </button>

                                <button
                                  type="button"
                                  onClick={() => gradeExercise(i)}
                                  disabled={running || (requiresReflection && !reflection.trim())}
                                  style={{
                                    border: 'none',
                                    borderRadius: 8,
                                    padding: '8px 12px',
                                    background: running || (requiresReflection && !reflection.trim()) ? '#78968D' : sea,
                                    color: '#fff',
                                    cursor: running ? 'wait' : (requiresReflection && !reflection.trim()) ? 'not-allowed' : 'pointer',
                                    fontSize: 12,
                                    fontWeight: 900,
                                  }}
                                >
                                  {running ? 'Grading…' : 'Grade My Code ✓'}
                                </button>
                              </div>

                              {result && (
                                <div
                                  style={{
                                    marginTop: 13,
                                    padding: 12,
                                    borderRadius: 10,
                                    background: result.status === 'correct'
                                      ? (darkMode ? '#123126' : '#ECF8F1')
                                      : (darkMode ? '#321F1E' : '#FFF1EF'),
                                    color: result.status === 'correct'
                                      ? (darkMode ? '#A8DFC2' : '#226C4B')
                                      : (darkMode ? '#F0B7B2' : '#8E302B'),
                                    fontSize: 13.2,
                                    lineHeight: 1.7,
                                  }}
                                >
                                  <strong>
                                    {result.status === 'correct'
                                      ? `✓ Correct · ${result.earned}/${item.points} points`
                                      : result.status === 'error'
                                        ? '✕ Execution error · 0 points'
                                        : `✕ Not quite · ${result.earned}/${item.points} points`}
                                  </strong>
                                  <div style={{ marginTop: 5 }}>
                                    {result.status === 'correct'
                                      ? item.correctExplanation
                                      : result.status === 'error'
                                        ? item.incorrectExplanation
                                        : item.incorrectExplanation}
                                  </div>
                                  <div style={{ marginTop: 7 }}>
                                    <strong>Your latest output:</strong>{' '}
                                    <code>{result.output || 'No output.'}</code>
                                  </div>
                                  {requiresReflection && reflection.trim() && (
                                    <div style={{ marginTop: 7 }}>
                                      <strong>Written response:</strong> Submitted for this exercise. Its meaning is not automatically assessed.
                                    </div>
                                  )}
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
                          display: 'flex',
                          justifyContent: 'flex-start',
                          marginTop: 30,
                          paddingTop: 20,
                           paddingBottom: 20,
                          borderTop: `1px solid ${line}`,
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setActiveTab('Quiz')
                            window.scrollTo({ top: 0, behavior: 'smooth' })
                          }}
                          style={{
                    border: 'none',
                    borderRadius: 10,
                    padding: '13px 20px',
                    background: '#059669',
                    color: '#fff',
                    cursor: 'pointer',
                    fontSize: 14,
                    fontWeight: 900,
                    letterSpacing: '.02em',
                    boxShadow: '0 6px 18px rgba(8, 111, 94, .18)',
                  }}
                        >
                          Move To Quizes →
                        </button>
                      </div>
                    </>
                  )
                })()}
              </section>
            )}

            {activeTab === 'Quiz' && (
              <section style={{ marginTop: 25 }}>
                {(() => {
                  const lessonQuizzes = teachingGuide[selectedLessonNumber]?.quizzes ?? []
                  const totalPoints = lessonQuizzes.length * 5
                  const earnedPoints = lessonQuizzes.reduce(
                    (sum, _, index) =>
                      sum + (quizResults[`${selectedLessonNumber}-${index}`]?.earned ?? 0),
                    0
                  )
                  const gradedCount = lessonQuizzes.filter(
                    (_, index) => Boolean(quizResults[`${selectedLessonNumber}-${index}`])
                  ).length

                  return (
                    <>
                      <div style={{ fontSize: 10.8, fontWeight: 900, letterSpacing: '.14em', color: sea, textTransform: 'uppercase' }}>
                        QUIZ · GRADED CHECKPOINT
                      </div>
                      <h2 style={{ fontSize: 24, margin: '8px 0 7px' }}>
                        Check your understanding
                      </h2>
                      <p style={{ color: muted, fontSize: 14.4, lineHeight: 1.75, margin: 0, maxWidth: 780 }}>
                        Choose an answer and submit it. Every question is worth 5 points.
                        You will immediately see an explanation for both correct and incorrect answers.
                        Nothing is locked if you make a mistake.
                      </p>

                      <div
                        style={{
                          marginTop: 18,
                          padding: 16,
                          border: `1px solid ${line}`,
                          borderRadius: 13,
                          background: panel,
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 16,
                          flexWrap: 'wrap',
                        }}
                      >
                        <div>
                          <div style={{ fontSize: 10.8, fontWeight: 900, color: sea, letterSpacing: '.12em', textTransform: 'uppercase' }}>
                            FIRST CONTACT QUIZ SCORE
                          </div>
                          <div style={{ marginTop: 5, fontSize: 21.6, fontWeight: 900 }}>
                            {earnedPoints} / {totalPoints}
                          </div>
                        </div>
                        <div style={{ color: muted, fontSize: 13.2 }}>
                          {gradedCount} / {lessonQuizzes.length} questions graded
                        </div>
                      </div>

                      <div style={{ display: 'grid', gap: 12, marginTop: 16 }}>
                        {lessonQuizzes.map((item, quizIndex) => (
  <QuizCard
    key={`${selectedLessonNumber}-quiz-${quizIndex}`}
    number={quizIndex + 1}
    data={item}
    result={quizResults[`${selectedLessonNumber}-${quizIndex}`]}
                            onGrade={(choice) => {
                              const correct = choice === item.correct
                              setQuizResults((current) => ({
                                ...current,
                                [`${selectedLessonNumber}-${quizIndex}`]: {
                                  selected: choice,
                                  correct,
                                  earned: correct ? 5 : 0,
                                },
                              }))
                            }}
                            darkMode={darkMode}
                            panel={panel}
                            panel2={panel2}
                            line={line}
                            ink={ink}
                            muted={muted}
                            sea={sea}
                            seaSoft={seaSoft}
                          />
                        ))}
                      </div>

                      <div
                 id="quiz-navigation-footer"
                 data-navigation-footer="true"
                        style={{
                          display: 'flex',
                          justifyContent: 'flex-start',
                          marginTop: 30,
                          paddingTop: 20,
                           paddingBottom: 20,
                          borderTop: `1px solid ${line}`,
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setActiveTab('Reference')
                            window.scrollTo({ top: 0, behavior: 'smooth' })
                          }}
                          style={{
                    border: 'none',
                    borderRadius: 10,
                    padding: '13px 20px',
                    background: '#059669',
                    color: '#fff',
                    cursor: 'pointer',
                    fontSize: 14,
                    fontWeight: 900,
                    letterSpacing: '.02em',
                    boxShadow: '0 6px 18px rgba(8, 111, 94, .18)',
                  }}
                        >
                          Move To References →
                        </button>
                      </div>
                    </>
                  )
                })()}
              </section>
            )}

            {activeTab === 'Reference' && (
              <section style={{ marginTop: 25, paddingBottom: 50 }}>
                <div
                  style={{
                    maxWidth: 900,
                    margin: '0 auto',
                  }}
                >
                  <div
                    style={{
                      fontSize: 10.8,
                      letterSpacing: 1.6,
                      fontWeight: 900,
                      color: sea,
                      textTransform: 'uppercase',
                      marginBottom: 10,
                    }}
                  >
                    LESSON {String(selectedLessonNumber).padStart(2, '0')} · QUICK REFERENCE
                  </div>

                  <h2
                    style={{
                      margin: 0,
                      fontSize: 36,
                      lineHeight: 1.12,
                      letterSpacing: '-.03em',
                    }}
                  >
                    {activeCurriculumLesson.title} Reference Guide
                  </h2>

                  <p
                    style={{
                      margin: '12px 0 26px',
                      maxWidth: 760,
                      color: muted,
                      fontSize: 15.6,
                      lineHeight: 1.75,
                    }}
                  >
                    A practical companion to {activeCurriculumLesson.title}.{' '}
                    {activeCurriculumLesson.focus} Use the lesson notes, code
                    breakdown, and worked example below while you learn. This
                    guide changes with the lesson you select in the Learning Path.
                  </p>

                  <div
                    style={{
                      margin: '0 0 22px',
                      padding: 16,
                      border: `1px solid ${line}`,
                      borderRadius: 12,
                      background: panel,
                    }}
                  >
                    <label htmlFor="python-reference-search" style={{ display: 'block', fontSize: 12, fontWeight: 850, marginBottom: 8, color: ink }}>
                      Search the reference
                    </label>
                    <input
                      id="python-reference-search"
                      type="search"
                      value={referenceSearch}
                      onChange={(event) => setReferenceSearch(event.target.value)}
                      placeholder="Search concepts, explanations, or examples..."
                      style={{ width: '100%', boxSizing: 'border-box', padding: '11px 12px', border: `1px solid ${line}`, borderRadius: 9, background: darkMode ? '#0B1718' : '#FFFFFF', color: ink, fontSize: 13, outlineColor: sea }}
                    />
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
                      {[
                        ['learn-concepts', 'Learn the concept'],
                        ['lesson-example', 'Lesson example'],
                        ['guided-lesson', 'Guided lesson'],
                        ['python-foundations', 'Python foundations'],
                        ['quick-syntax', 'Quick syntax lookup'],
                      ].map(([target, label]) => (
                        <a key={target} href={`#${target}`} onClick={(event) => { event.preventDefault(); document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }} style={{ display: 'inline-block', padding: '7px 10px', borderRadius: 8, border: `1px solid ${line}`, color: sea, textDecoration: 'none', fontSize: 11.5, fontWeight: 800 }}>
                          {label}
                        </a>
                      ))}
                    </div>
                  </div>

                  <div
                    id="learn-concepts"
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: 12,
                      marginBottom: 22,
                      scrollMarginTop: 24,
                    }}
                  >
                    <div
                      style={{
                        gridColumn: '1 / -1',
                        padding: 18,
                        border: `1px solid ${darkMode ? '#1B5146' : '#C9E8DC'}`,
                        borderRadius: 12,
                        background: darkMode ? '#102A25' : '#EAF6F1',
                      }}
                    >
                      <div style={{ fontSize: 10, letterSpacing: 1.3, fontWeight: 900, color: sea, textTransform: 'uppercase' }}>
                        CURRENT LESSON · CORE IDEA
                      </div>
                      <h3 style={{ margin: '8px 0', fontSize: 19, color: ink }}>
                        What you are learning
                      </h3>
                      <p style={{ margin: 0, color: muted, fontSize: 13.5, lineHeight: 1.75 }}>
                        {activeTeachingGuide?.why ?? activeCurriculumLesson.focus}
                      </p>
                    </div>

                    <div
                      style={{
                        padding: 18,
                        border: `1px solid ${line}`,
                        borderRadius: 12,
                        background: panel,
                        minWidth: 0,
                      }}
                    >
                      <h3 id="lesson-example" style={{ margin: '0 0 10px', fontSize: 16, fontWeight: 900, scrollMarginTop: 24 }}>
                        Lesson example
                      </h3>
                      <p style={{ margin: '0 0 10px', color: muted, fontSize: 12.8, lineHeight: 1.65 }}>
                        Read this example before running it. Identify what each line is asking Python to do.
                      </p>
                      <pre
                        style={{
                          margin: 0,
                          padding: 12,
                          borderRadius: 9,
                          background: darkMode ? '#061014' : '#F1F7F4',
                          color: darkMode ? '#C9E7DD' : ink,
                          fontSize: 12,
                          lineHeight: 1.65,
                          whiteSpace: 'pre-wrap',
                          overflowX: 'auto',
                        }}
                      >
                        {activeTeachingGuide?.code ?? `# ${activeCurriculumLesson.title}`}
                      </pre>
                      {activeTeachingGuide?.whatPythonDoes && (
                        <p style={{ margin: '11px 0 0', color: muted, fontSize: 12.8, lineHeight: 1.7 }}>
                          <strong style={{ color: ink }}>What Python does: </strong>
                          {activeTeachingGuide.whatPythonDoes}
                        </p>
                      )}
                    </div>

                    <div
                      style={{
                        padding: 18,
                        border: `1px solid ${line}`,
                        borderRadius: 12,
                        background: panel,
                        minWidth: 0,
                      }}
                    >
                      <h3 style={{ margin: '0 0 10px', fontSize: 16, fontWeight: 900 }}>
                        Read the important parts
                      </h3>
                      {activeTeachingGuide?.codeBreakdown?.length ? (
                        <div style={{ display: 'grid', gap: 10 }}>
                          {activeTeachingGuide.codeBreakdown.map((part, index) => (
                            <div key={`${index}-${part.part}`}>
                              <code
                                style={{
                                  display: 'inline-block',
                                  padding: '4px 7px',
                                  borderRadius: 6,
                                  background: darkMode ? '#0C211C' : '#F1F7F4',
                                  color: darkMode ? '#C9E7DD' : ink,
                                  fontSize: 11.8,
                                  fontWeight: 800,
                                }}
                              >
                                {part.part}
                              </code>
                              <p style={{ margin: '5px 0 0', color: muted, fontSize: 12.8, lineHeight: 1.65 }}>
                                {part.meaning}
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p style={{ margin: 0, color: muted, fontSize: 13, lineHeight: 1.7 }}>
                          {activeCurriculumLesson.focus}
                        </p>
                      )}
                    </div>

                    <div
                      style={{
                        gridColumn: '1 / -1',
                        padding: 18,
                        border: `1px solid ${line}`,
                        borderRadius: 12,
                        background: panel,
                      }}
                    >
                      <h3 id="guided-lesson" style={{ margin: '0 0 10px', fontSize: 16, fontWeight: 900, scrollMarginTop: 24 }}>
                        A guided way through this lesson
                      </h3>
                      <ol style={{ margin: 0, paddingLeft: 21, color: muted, fontSize: 13.2, lineHeight: 1.85 }}>
                        {(activeTeachingGuide?.steps ?? [activeCurriculumLesson.focus]).slice(0, 5).map((step, index) => (
                          <li key={`${index}-${step}`}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  <h3 id="python-foundations" style={{ margin: '0 0 12px', fontSize: 18, fontWeight: 900, scrollMarginTop: 24 }}>
                    Learn the concepts: Python foundations
                  </h3>
                  <p style={{ margin: '0 0 16px', color: muted, fontSize: 13.2, lineHeight: 1.7 }}>
                    These core concepts remain useful throughout the curriculum. Use them whenever a later lesson builds on an earlier Python idea.
                  </p>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: 12,
                    }}
                  >
                    {[
                      {
                        title: 'Instructions',
                        text: 'A Python program is a sequence of instructions. Each instruction tells Python to perform an action. Python normally works through the instructions in order, from top to bottom.',
                        example: 'print("Hello, Harbor")',
                      },
                      {
                        title: 'The print() function',
                        text: 'print() is a built-in Python function. A function is a named action that you can ask Python to perform. print() displays the value you place inside its parentheses.',
                        example: 'print("Hello")  →  Hello',
                      },
                      {
                        title: 'Syntax',
                        text: 'Syntax means the rules for writing valid Python code. Parentheses, quotation marks, commas, and indentation all have meaning. A small missing or misplaced character can cause an error.',
                        example: 'print("Harbor online")',
                      },
                      {
                        title: 'Strings (text)',
                        text: 'A string is text. Put the text between matching single or double quotation marks. The quotation marks tell Python where the text begins and ends; they are not included in the displayed output.',
                        example: 'print("Python")',
                      },
                      {
                        title: 'Numbers',
                        text: 'Numbers can be written without quotation marks. Whole numbers such as 42 are integers. Decimal numbers such as 3.14 are floating-point numbers. Quoting a number turns it into text.',
                        example: 'print(42)  ·  print(3.14)',
                      },
                      {
                        title: 'Values and data types',
                        text: 'A value is a piece of information Python can work with. Common types include strings (str), integers (int), floating-point numbers (float), and Boolean values (bool). The type affects what operations make sense.',
                        example: '"Harbor" · 42 · 3.14 · True',
                      },
                      {
                        title: 'Boolean values',
                        text: 'A Boolean value represents one of two states: True or False. Capitalization matters in Python. These are values, not strings, so they are written without quotation marks.',
                        example: 'print(True)  ·  print(False)',
                      },
                      {
                        title: 'Expressions',
                        text: 'An expression is code Python can evaluate to produce a value. Expressions can contain values and operators. When you put an expression inside print(), Python evaluates it and displays the result.',
                        example: 'print(10 + 5)  →  15',
                      },
                      {
                        title: 'Arithmetic operators',
                        text: 'Operators tell Python to perform calculations. The common arithmetic operators are + (addition), - (subtraction), * (multiplication), / (division), // (floor division), % (remainder), and ** (power).',
                        example: 'print(8 + 2)  ·  print(8 * 2)',
                      },
                      {
                        title: 'Joining strings',
                        text: 'The + operator joins strings together. Python does not automatically add spaces between joined strings, so include a space inside one of the strings when you need one.',
                        example: 'print("Hello" + " " + "there")',
                      },
                      {
                        title: 'Execution order',
                        text: 'Python generally executes separate statements from top to bottom. Within an expression, operator precedence determines which operation happens first. Parentheses let you make the intended order explicit.',
                        example: 'print(2 + 3 * 4)  →  14',
                      },
                      {
                        title: 'Comments',
                        text: 'A comment is a note for people reading the code. Python ignores everything on a line after the # comment marker. Comments do not appear in the program output.',
                        example: '# This is a comment',
                      },
                      {
                        title: 'Code and output',
                        text: 'Code is the instruction you write. Output is the result Python displays after running it. They are different: print("Hello") is code, while Hello is its output.',
                        example: 'CODE: print("Hello")  →  OUTPUT: Hello',
                      },
                      {
                        title: 'Errors',
                        text: 'An error means Python could not understand or complete something in the program. Read the error message, find the line it points to, and check spelling, quotation marks, parentheses, and the values used.',
                        example: 'read → locate → inspect → correct → run again',
                      },
                      {
                        title: 'Predict before running',
                        text: 'Before pressing Run, read the code and write down what you expect to see. Then run it and compare the real output with your prediction. This helps you understand how Python evaluates each instruction.',
                        example: 'predict → run → compare → explain',
                      },
                      {
                        title: 'Read code in small pieces',
                        text: 'When a line looks unfamiliar, identify its parts one at a time: the function or action, the opening and closing punctuation, the values, and any operators. Then describe what Python should do.',
                        example: 'print("Age:", 20)',
                      },
                    ].filter((item) => `${item.title} ${item.text} ${item.example}`.toLowerCase().includes(referenceSearch.trim().toLowerCase())).map((item) => (
                      <div
                        id={`reference-topic-${item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                        key={item.title}
                        style={{
                          padding: 18,
                          background: panel,
                          border: `1px solid ${line}`,
                          borderRadius: 12,
                          minHeight: 132,
                          boxSizing: 'border-box',
                        }}
                      >
                        <div
                          style={{
                            fontSize: 16.8,
                            fontWeight: 900,
                            marginBottom: 8,
                          }}
                        >
                          {item.title}
                        </div>

                        <div
                          style={{
                            color: muted,
                            fontSize: 13.2,
                            lineHeight: 1.65,
                            marginBottom: 12,
                          }}
                        >
                          {item.text}
                        </div>

                        <code
                          style={{
                            display: 'block',
                            padding: '8px 10px',
                            borderRadius: 8,
                            background: darkMode ? '#0C211C' : '#F1F7F4',
                            color: darkMode ? '#C9E7DD' : ink,
                            fontSize: 12,
                            fontWeight: 700,
                            overflowX: 'auto',
                          }}
                        >
                          {item.example}
                        </code>
                      </div>
                    ))}
                  </div>
                  <div
                    style={{
                      marginTop: 22,
                      padding: 17,
                      borderRadius: 12,
                      background: darkMode ? '#102A25' : '#EAF6F1',
                      border: `1px solid ${darkMode ? '#1B5146' : '#C9E8DC'}`,
                      color: darkMode ? '#B9D9CF' : '#27584B',
                      fontSize: 13.2,
                      lineHeight: 1.7,
                    }}
                  >
                    <strong>How to use this reference:</strong> read the
                    explanation, study the example, predict the result, and
                    then try the code in Harbor Console. Change one small
                    thing at a time and run it again. The goal is not to
                    memorize every example; it is to understand why Python
                    produces each result.
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: 12,
                      marginTop: 14,
                    }}
                  >
                    <div
                      style={{
                        padding: 18,
                        border: `1px solid ${line}`,
                        borderRadius: 12,
                        background: panel,
                      }}
                    >
                      <h3 id="quick-syntax" style={{ margin: '0 0 10px', fontSize: 16, fontWeight: 900, scrollMarginTop: 24 }}>
                        Quick syntax lookup · First Contact checklist
                      </h3>
                      <ul
                        style={{
                          margin: 0,
                          paddingLeft: 19,
                          color: muted,
                          fontSize: 13.2,
                          lineHeight: 1.9,
                        }}
                      >
                        <li>Write the function name correctly: <code>print</code>.</li>
                        <li>Put the opening and closing parentheses in place.</li>
                        <li>Use matching quotation marks around text.</li>
                        <li>Do not put quotation marks around numbers when you mean a number.</li>
                        <li>Check that every opening bracket or quote has a matching closing one.</li>
                        <li>Read the code from left to right, then consider the line order.</li>
                      </ul>
                    </div>

                    <div
                      style={{
                        padding: 18,
                        border: `1px solid ${line}`,
                        borderRadius: 12,
                        background: panel,
                      }}
                    >
                      <h3 style={{ margin: '0 0 10px', fontSize: 16, fontWeight: 900 }}>
                        One line, piece by piece
                      </h3>
                      <code
                        style={{
                          display: 'block',
                          padding: '10px 12px',
                          borderRadius: 8,
                          background: darkMode ? '#0C211C' : '#F1F7F4',
                          color: darkMode ? '#C9E7DD' : ink,
                          fontSize: 12.5,
                          fontWeight: 750,
                          overflowX: 'auto',
                        }}
                      >
                        print("Score:", 10 + 5)
                      </code>
                      <ol
                        style={{
                          margin: '12px 0 0',
                          paddingLeft: 19,
                          color: muted,
                          fontSize: 13.2,
                          lineHeight: 1.8,
                        }}
                      >
                        <li><code>print</code> asks Python to display something.</li>
                        <li><code>( )</code> contain the values given to the function.</li>
                        <li><code>"Score:"</code> is a string, so it is text.</li>
                        <li><code>10 + 5</code> is an expression; Python calculates it as 15.</li>
                        <li>The displayed result is <strong style={{ color: ink }}>Score: 15</strong>.</li>
                      </ol>
                    </div>
                  </div>

                  <div
                    style={{
                      marginTop: 22,
                      padding: 17,
                      borderRadius: 12,
                      background: darkMode ? '#102A25' : '#EAF6F1',
                      border: `1px solid ${darkMode ? '#1B5146' : '#C9E8DC'}`,
                      color: darkMode ? '#B9D9CF' : '#27584B',
                      fontSize: 13.2,
                      lineHeight: 1.7,
                    }}
                  >
                    <strong>How to use this reference:</strong> read the
                    explanation, study the example, predict the result, and
                    then try the code in Harbor Console. Change one small
                    thing at a time and run it again. The goal is not to
                    memorize every example; it is to understand why Python
                    produces each result.
                  </div>
                </div>
              </section>
            )}

          </div>
        </main>

        {panelFocus === 'none' && consoleOpen && (
          <div
            role="separator"
            aria-orientation="vertical"
            aria-label="Drag to resize Harbor Console"
            title="Drag to resize Harbor Console"
            onPointerDown={(event) => beginPanelDrag('console', event)}
            style={{
              position: 'absolute',
              zIndex: 100,
              top: 0,
              bottom: 0,
              right: `${consolePanelWidth}px`,
              width: 9,
              marginRight: -4.5,
              cursor: 'col-resize',
              touchAction: 'none',
              background: 'transparent',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: 2,
                height: 42,
                transform: 'translate(-50%, -50%)',
                borderRadius: 99,
                background: draggingPanel === 'console' ? sea : line,
                opacity: draggingPanel === 'console' ? 1 : .65,
                pointerEvents: 'none',
              }}
            />
          </div>
        )}

        {/* RIGHT: HARBOR CONSOLE */}
        <section
          data-harbor-console
          style={{
            gridColumn: 3,
            position: 'relative',
            alignSelf: 'stretch',
            justifySelf: 'stretch',
            width: '100%',
            minWidth: 0,
            maxWidth: 'none',
            height: '100%',
            minHeight: 0,
            maxHeight: 'none',
            boxSizing: 'border-box',
            zIndex: 30,
            fontWeight: 400,
            fontFamily: "'Segoe UI', Arial, sans-serif",
            display: 'flex',
            flexDirection: 'column',
            background: '#1E1E1E',
            color: '#D4D4D4',
            borderLeft: '1px solid #3A3A3A',
            borderTop: 'none',
            borderRight: 'none',
            borderBottom: 'none',
            borderRadius: 0,
            transform: consoleOpen ? 'translateX(0)' : 'translateX(105%)',
            transition: 'transform .48s cubic-bezier(.16,1,.3,1), box-shadow .24s ease',
            willChange: 'transform',
            backfaceVisibility: 'hidden',
            boxShadow: consoleOpen ? '-10px 0 28px rgba(0,0,0,.14)' : 'none',
            overflow: 'hidden',
            pointerEvents: consoleOpen ? 'auto' : 'none',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 9,
              padding: '10px 12px',
              borderBottom: '1px solid #3A3A3A',
              background: '#252526',
              boxSizing: 'border-box',
              flex: '0 0 auto',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                minWidth: 0,
              }}
            >
              <div style={{ minWidth: 0 }}>
                <div
                  style={{
                    fontSize: 10,
                    letterSpacing: 0.7,
                    color: '#A7A7A7',
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                    fontFamily: 'inherit',
                  }}
                >
                  HARBOR CONSOLE
                </div>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: '#E0E0E0',
                    marginTop: 2,
                    fontFamily: 'inherit',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Python playground
                </div>
              </div>

              <button
                type="button"
                title={consoleNarrow ? 'Expand console' : 'Shrink console'}
                aria-label={consoleNarrow ? 'Expand console' : 'Shrink console'}
                onClick={() => {
                  setPanelFocus('none')
                  setConsoleNarrow((v) => !v)
                }}
                style={{
                  flex: '0 0 26px',
                  width: 26,
                  height: 26,
                  padding: 0,
                  border: '1px solid #414141',
                  background: '#2D2D30',
                  color: '#D0D0D0',
                  borderRadius: 6,
                  cursor: 'pointer',
                  fontSize: 14,
                  lineHeight: 1,
                  fontWeight: 600,
                  fontFamily: 'inherit',
                }}
              >
                {consoleNarrow ? '+' : '−'}
              </button>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                width: '100%',
                minWidth: 0,
              }}
            >
              <button
                type="button"
                onClick={() => setCode(selectedProblem.starterCode)}
                style={{
                  flex: '1 1 0',
                  minWidth: 0,
                  height: 30,
                  padding: '0 10px',
                  border: '1px solid #414141',
                  background: '#2D2D30',
                  color: '#D0D0D0',
                  borderRadius: 6,
                  cursor: 'pointer',
                  fontSize: 11,
                  lineHeight: 1,
                  fontWeight: 600,
                  fontFamily: 'inherit',
                  whiteSpace: 'nowrap',
                }}
              >
                Reset
              </button>

              <button
                type="button"
                onClick={runCode}
                disabled={running}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  flex: '1.15 1 0',
                  minWidth: 0,
                  height: 30,
                  padding: '0 10px',
                  border: '1px solid #059669',
                  background: running ? '#047857' : '#059669',
                  color: '#FFFFFF',
                  borderRadius: 6,
                  cursor: running ? 'wait' : 'pointer',
                  fontSize: 11,
                  lineHeight: 1,
                  fontWeight: 700,
                  fontFamily: 'inherit',
                  whiteSpace: 'nowrap',
                }}
              >
                <span>{running ? 'Running' : 'Run'}</span>
                <span aria-hidden="true" style={{ fontSize: 10 }}>▶</span>
              </button>

              <button
                type="button"
                onClick={submit}
                style={{
                  flex: '1 1 0',
                  minWidth: 0,
                  height: 30,
                  padding: '0 10px',
                  border: '1px solid #059669',
                  background: '#059669',
                  color: '#FFFFFF',
                  borderRadius: 6,
                  cursor: 'pointer',
                  fontSize: 11,
                  lineHeight: 1,
                  fontWeight: 700,
                  fontFamily: 'inherit',
                  whiteSpace: 'nowrap',
                }}
              >
                Submit
              </button>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 9,
              padding: '7px 12px',
              borderBottom: '1px solid #383838',
              color: '#A7A7A7',
              fontSize: 11.5,
              fontWeight: 500,
              fontFamily: 'inherit',
            }}
          >
            <span style={{ color: '#10B981' }}>●</span>
            main.py
            <span style={{ marginLeft: 'auto' }}>Python 3</span>
          </div>

          <textarea
            ref={editorRef}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
            aria-label="Python code editor"
            style={{
              flex: 1,
              minHeight: 0,
              width: '100%',
              boxSizing: 'border-box',
              resize: 'none',
              outline: 'none',
              border: 'none',
              background: '#1E1E1E',
              color: '#E2E2E2',
              padding: '14px 15px',
              fontFamily: "Consolas, 'Cascadia Mono', 'Courier New', monospace",
              fontSize: 14,
              fontWeight: 500,
              lineHeight: 1.65,
              letterSpacing: 0,
            }}
          />

          <div
            style={{
              borderTop: '1px solid #3A3A3A',
              background: '#252526',
              minHeight: 138,
              padding: '10px 12px',
              boxSizing: 'border-box',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                color: '#A7A7A7',
                fontSize: 10.5,
                fontWeight: 650,
                letterSpacing: 0.55,
                fontFamily: 'inherit',
                marginBottom: 8,
              }}
            >
              <span>OUTPUT</span>
              <span>{isSolved ? 'WAYPOINT CLEARED ✓' : 'READY'}</span>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
                marginBottom: 6,
              }}
            >
              <span
                style={{
                  color: '#A7A7A7',
                  fontSize: 10,
                  fontWeight: 600,
                  letterSpacing: 0.35,
                  fontFamily: 'inherit',
                }}
              >
                YOUR OUTPUT
              </span>

              <span
                style={{
                  color: '#10B981',
                  fontSize: 10.5,
                  fontWeight: 500,
                  fontFamily: 'inherit',
                  whiteSpace: 'nowrap',
                }}
              >
                SHIFT + ENTER TO RUN
              </span>
            </div>

            <pre
              style={{
                margin: 0,
                color: '#E0E0E0',
                whiteSpace: 'pre-wrap',
                fontFamily: "Consolas, 'Cascadia Mono', 'Courier New', monospace",
                fontSize: 12,
                fontWeight: 500,
                lineHeight: 1.65,
                letterSpacing: 0,
                }}
            >
              {output || 'Press Shift + Enter to run your code.'}
            </pre>
          </div>
        </section>
      </div>
      </div>
    </>
  )
}
