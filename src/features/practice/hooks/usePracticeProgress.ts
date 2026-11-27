"use client"

import { useCallback, useEffect, useState } from "react"

import {
  PracticeProgressService,
} from "../services/progress/PracticeProgressService"

import type {
  PracticeProgressData,
  PracticeTab,
  PracticeTheme,
} from "../repositories/PracticeProgressRepository"

const DEFAULT_PROGRESS: PracticeProgressData = {
  clearedLessons: [],
  selectedLessonNumber: 1,
  activeTab: "Learn",
}

export function usePracticeProgress() {
  const [progress, setProgress] =
    useState<PracticeProgressData>(DEFAULT_PROGRESS)

  const [solvedIds, setSolvedIds] = useState<number[]>([])
  const [code, setCode] = useState("")
  const [theme, setThemeState] = useState<PracticeTheme>("light")
  const [progressHydrated, setProgressHydrated] = useState(false)

  const [service] = useState(
    () => new PracticeProgressService(),
  )

  useEffect(() => {
    const savedProgress = service.loadProgress()
    const savedSolvedIds = service.loadSolvedProblemIds()
    const savedTheme = service.loadTheme()

    setProgress(savedProgress)
    setSolvedIds(savedSolvedIds)

    if (savedTheme) {
      setThemeState(savedTheme)
    }

    setProgressHydrated(true)
  }, [service])

  useEffect(() => {
    if (!progressHydrated) return

    service.saveProgress(progress)
  }, [progress, progressHydrated, service])

  useEffect(() => {
    if (!progressHydrated) return

    service.saveSolvedProblemIds(solvedIds)
  }, [solvedIds, progressHydrated, service])

  useEffect(() => {
    if (!progressHydrated) return

    service.saveTheme(theme)
  }, [theme, progressHydrated, service])

  useEffect(() => {
    if (!progressHydrated) return

    const savedCode = service.loadLessonCode(
      progress.selectedLessonNumber,
    )

    if (savedCode !== null) {
      setCode(savedCode)
    }
  }, [progress.selectedLessonNumber, progressHydrated, service])

  useEffect(() => {
    if (!progressHydrated) return

    service.saveLessonCode(
      progress.selectedLessonNumber,
      code,
    )
  }, [code, progress.selectedLessonNumber, progressHydrated, service])

  const selectLesson = useCallback((lessonNumber: number) => {
    setProgress((current) => ({
      ...current,
      selectedLessonNumber: lessonNumber,
    }))
  }, [])

  const selectTab = useCallback((activeTab: PracticeTab) => {
    setProgress((current) => ({
      ...current,
      activeTab,
    }))
  }, [])

  const completeLesson = useCallback((lessonNumber: number) => {
    setProgress((current) => ({
      ...current,
      clearedLessons: Array.from(
        new Set([...current.clearedLessons, lessonNumber]),
      ).sort((a, b) => a - b),
    }))
  }, [])

  const markProblemSolved = useCallback((problemId: number) => {
    setSolvedIds((current) =>
      current.includes(problemId)
        ? current
        : [...current, problemId],
    )
  }, [])

  const setTheme = useCallback((nextTheme: PracticeTheme) => {
    setThemeState(nextTheme)
  }, [])

  const updateCode = useCallback((nextCode: string) => {
    setCode(nextCode)
  }, [])

  return {
    progress,
    solvedIds,
    code,
    theme,
    progressHydrated,

    selectedLessonNumber: progress.selectedLessonNumber,
    activeTab: progress.activeTab,
    clearedLessons: progress.clearedLessons,

    setProgress,
    setSolvedIds,
    setCode: updateCode,
    setTheme,

    selectLesson,
    selectTab,
    completeLesson,
    markProblemSolved,
  }
}
