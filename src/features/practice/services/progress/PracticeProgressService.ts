import type {
  PracticeProgressData,
  PracticeProgressRepository,
  PracticeTab,
  PracticeTheme,
} from "../../repositories/PracticeProgressRepository"

import { LocalPracticeProgressRepository } from "../../repositories/LocalPracticeProgressRepository"

const TOTAL_LESSONS = 60

const DEFAULT_PROGRESS: PracticeProgressData = {
  clearedLessons: [],
  selectedLessonNumber: 1,
  activeTab: "Learn",
}

export class PracticeProgressService {
  constructor(
    private readonly repository: PracticeProgressRepository =
      new LocalPracticeProgressRepository(),
  ) {}

  loadProgress(): PracticeProgressData {
    const saved = this.repository.loadProgress()

    if (!saved) {
      return { ...DEFAULT_PROGRESS }
    }

    return this.normalizeProgress(saved)
  }

  saveProgress(progress: PracticeProgressData): void {
    const normalized = this.normalizeProgress({
      ...progress,
      savedAt: Date.now(),
    })

    this.repository.saveProgress(normalized)
  }

  completeLesson(lessonNumber: number): PracticeProgressData {
    if (!this.isValidLessonNumber(lessonNumber)) {
      return this.loadProgress()
    }

    const current = this.loadProgress()

    const clearedLessons = Array.from(
      new Set([...current.clearedLessons, lessonNumber]),
    ).sort((a, b) => a - b)

    const updated: PracticeProgressData = {
      ...current,
      clearedLessons,
      savedAt: Date.now(),
    }

    this.repository.saveProgress(updated)

    return updated
  }

  isLessonCompleted(lessonNumber: number): boolean {
    if (!this.isValidLessonNumber(lessonNumber)) {
      return false
    }

    return this.loadProgress().clearedLessons.includes(
      lessonNumber,
    )
  }

  loadLessonCode(lessonNumber: number): string | null {
    if (!this.isValidLessonNumber(lessonNumber)) {
      return null
    }

    return this.repository.loadLessonCode(lessonNumber)
  }

  saveLessonCode(
    lessonNumber: number,
    code: string,
  ): void {
    if (!this.isValidLessonNumber(lessonNumber)) {
      return
    }

    this.repository.saveLessonCode(lessonNumber, code)
  }

  loadTheme(): PracticeTheme | null {
    return this.repository.loadTheme()
  }

  saveTheme(theme: PracticeTheme): void {
    this.repository.saveTheme(theme)
  }

  loadSolvedProblemIds(): number[] {
    return this.repository.loadSolvedProblemIds() ?? []
  }

  saveSolvedProblemIds(ids: number[]): void {
    const validIds = Array.from(
      new Set(
        ids.filter(
          (id) =>
            Number.isInteger(id) && id > 0,
        ),
      ),
    )

    this.repository.saveSolvedProblemIds(validIds)
  }

  private normalizeProgress(
    progress: PracticeProgressData,
  ): PracticeProgressData {
    const clearedLessons = Array.from(
      new Set(
        progress.clearedLessons.filter(
          (lesson) => this.isValidLessonNumber(lesson),
        ),
      ),
    ).sort((a, b) => a - b)

    const selectedLessonNumber =
      this.isValidLessonNumber(progress.selectedLessonNumber)
        ? progress.selectedLessonNumber
        : 1

    const validTabs: PracticeTab[] = [
      "Learn",
      "Examples",
      "Exercises",
      "Quiz",
      "Reference",
    ]

    const activeTab = validTabs.includes(progress.activeTab)
      ? progress.activeTab
      : "Learn"

    return {
      clearedLessons,
      selectedLessonNumber,
      activeTab,
      ...(typeof progress.savedAt === "number"
        ? { savedAt: progress.savedAt }
        : {}),
    }
  }

  private isValidLessonNumber(
    lessonNumber: number,
  ): boolean {
    return (
      Number.isInteger(lessonNumber) &&
      lessonNumber >= 1 &&
      lessonNumber <= TOTAL_LESSONS
    )
  }
}
