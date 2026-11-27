"use client"

import { useCallback, useMemo, useState } from "react"

import type {
  CurriculumLesson,
  Difficulty,
  Problem,
} from "../types/practice.types"

import type { PracticeTab } from "../repositories/PracticeProgressRepository"

import { problems } from "../data/python/problems"

import {
  curriculumLessons,
  getLessonTrack,
  makeLessonProblem,
} from "../data/python/curriculum"

export type CurriculumLevelFilter =
  | "All"
  | "Beginner"
  | "Intermediate"
  | "Hard"

export type DifficultyFilter = "All" | Difficulty

export interface UseCurriculumOptions {
  selectedLessonNumber: number
  onSelectLesson: (lessonNumber: number) => void
  onSelectTab?: (tab: PracticeTab) => void
  onCodeChange?: (code: string) => void
  onProblemSelectionReset?: () => void
}

export function useCurriculum({
  selectedLessonNumber,
  onSelectLesson,
  onSelectTab,
  onCodeChange,
  onProblemSelectionReset,
}: UseCurriculumOptions) {
  const [selectedProblem, setSelectedProblem] =
    useState<Problem>(problems[0])

  const [problemSearch, setProblemSearch] = useState("")
  const [lessonSearch, setLessonSearch] = useState("")

  const [difficultyFilter, setDifficultyFilter] =
    useState<DifficultyFilter>("All")

  const [levelFilter, setLevelFilter] =
    useState<CurriculumLevelFilter>("All")

  const currentLesson = useMemo(
    () =>
      curriculumLessons.find(
        (lesson) => lesson.number === selectedLessonNumber,
      ) ?? curriculumLessons[0],
    [selectedLessonNumber],
  )

  const selectedProblemFromList = useMemo(
    () =>
      problems.find(
        (problem) => problem.id === selectedProblem.id,
      ) ?? problems[0],
    [selectedProblem.id],
  )

  const selectedProblemSolvedId = selectedProblemFromList.id

  const filteredProblems = useMemo(() => {
    const normalizedSearch = problemSearch.trim().toLowerCase()

    return problems.filter((problem) => {
      const difficultyMatches =
        difficultyFilter === "All" ||
        problem.difficulty === difficultyFilter

      const levelMatches =
        levelFilter === "All" ||
        (levelFilter === "Beginner" &&
          problem.difficulty === "Easy") ||
        (levelFilter === "Intermediate" &&
          problem.difficulty === "Medium") ||
        (levelFilter === "Hard" &&
          problem.difficulty === "Hard")

      const searchMatches =
        !normalizedSearch ||
        problem.title.toLowerCase().includes(normalizedSearch) ||
        problem.category.toLowerCase().includes(normalizedSearch) ||
        problem.tags.some((tag) =>
          tag.toLowerCase().includes(normalizedSearch),
        )

      return (
        difficultyMatches &&
        levelMatches &&
        searchMatches
      )
    })
  }, [problemSearch, difficultyFilter, levelFilter])

  const filteredLessons = useMemo(() => {
    const normalizedSearch = lessonSearch.trim().toLowerCase()

    return curriculumLessons.filter((lesson) => {
      const searchMatches =
        !normalizedSearch ||
        lesson.title.toLowerCase().includes(normalizedSearch) ||
        lesson.focus.toLowerCase().includes(normalizedSearch) ||
        getLessonTrack(lesson.number)
          .toLowerCase()
          .includes(normalizedSearch)

      const levelMatches =
        levelFilter === "All" ||
        lesson.level === levelFilter.toUpperCase()

      return searchMatches && levelMatches
    })
  }, [lessonSearch, levelFilter])

  const selectProblem = useCallback(
    (problem: Problem) => {
      onProblemSelectionReset?.()

      setSelectedProblem(problem)

      onSelectLesson(problem.id)
      onCodeChange?.(problem.starterCode)
      onSelectTab?.("Learn")
    },
    [
      onSelectLesson,
      onSelectTab,
      onCodeChange,
      onProblemSelectionReset,
    ],
  )

  const selectLesson = useCallback(
    (lesson: CurriculumLesson) => {
      onSelectLesson(lesson.number)
      onSelectTab?.("Learn")

      const linkedProblem = lesson.problemId
        ? problems.find(
            (problem) => problem.id === lesson.problemId,
          )
        : undefined

      if (linkedProblem) {
        selectProblem(linkedProblem)
        return
      }

      onProblemSelectionReset?.()

      const generatedProblem = makeLessonProblem(lesson)

      setSelectedProblem(generatedProblem)
      onCodeChange?.(generatedProblem.starterCode)
    },
    [
      onSelectLesson,
      onSelectTab,
      onCodeChange,
      onProblemSelectionReset,
      selectProblem,
    ],
  )

  const selectLessonByNumber = useCallback(
    (lessonNumber: number) => {
      const lesson = curriculumLessons.find(
        (item) => item.number === lessonNumber,
      )

      if (lesson) {
        selectLesson(lesson)
      }
    },
    [selectLesson],
  )

  const clearFilters = useCallback(() => {
    setProblemSearch("")
    setLessonSearch("")
    setDifficultyFilter("All")
    setLevelFilter("All")
  }, [])

  return {
    problems,
    curriculumLessons,

    selectedProblem: selectedProblemFromList,
    selectedProblemSolvedId,
    currentLesson,

    selectedLessonNumber,

    problemSearch,
    setProblemSearch,

    lessonSearch,
    setLessonSearch,

    difficultyFilter,
    setDifficultyFilter,

    levelFilter,
    setLevelFilter,

    filteredProblems,
    filteredLessons,

    selectProblem,
    selectLesson,
    selectLessonByNumber,

    clearFilters,
  }
}
