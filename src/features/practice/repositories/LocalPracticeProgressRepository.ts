import type {
  PracticeProgressData,
  PracticeProgressRepository,
  PracticeTab,
  PracticeTheme,
} from "./PracticeProgressRepository"

export class LocalPracticeProgressRepository
  implements PracticeProgressRepository
{
  private readonly progressKey =
    "hackersharbor-python-progress-v1"

  private readonly codeKeyPrefix =
    "hackersharbor-python-code-"

  private readonly themeKey =
    "hackersharbor-theme"

  private readonly solvedProblemsKey =
    "hackersharbor-solved-problems"

  private readonly validTabs: PracticeTab[] = [
    "Learn",
    "Examples",
    "Exercises",
    "Quiz",
    "Reference",
  ]

  private isBrowser(): boolean {
    return typeof window !== "undefined"
  }

  loadProgress(): PracticeProgressData | null {
    if (!this.isBrowser()) return null

    try {
      const saved = window.localStorage.getItem(this.progressKey)

      if (!saved) return null

      const parsed: unknown = JSON.parse(saved)

      if (
        typeof parsed !== "object" ||
        parsed === null
      ) {
        return null
      }

      const data = parsed as Record<string, unknown>

      const clearedLessons = Array.isArray(data.clearedLessons)
        ? data.clearedLessons.filter(
            (value): value is number =>
              typeof value === "number" &&
              Number.isInteger(value) &&
              value >= 1 &&
              value <= 60,
          )
        : []

      const selectedLessonNumber =
        typeof data.selectedLessonNumber === "number" &&
        Number.isInteger(data.selectedLessonNumber) &&
        data.selectedLessonNumber >= 1 &&
        data.selectedLessonNumber <= 60
          ? data.selectedLessonNumber
          : 1

      const activeTab = this.validTabs.includes(
        data.activeTab as PracticeTab,
      )
        ? (data.activeTab as PracticeTab)
        : "Learn"

      return {
        clearedLessons,
        selectedLessonNumber,
        activeTab,
        ...(typeof data.savedAt === "number"
          ? { savedAt: data.savedAt }
          : {}),
      }
    } catch {
      return null
    }
  }

  saveProgress(progress: PracticeProgressData): void {
    if (!this.isBrowser()) return

    try {
      window.localStorage.setItem(
        this.progressKey,
        JSON.stringify(progress),
      )
    } catch {
      // Browser storage may be unavailable or full.
    }
  }

  loadLessonCode(lessonNumber: number): string | null {
    if (!this.isBrowser()) return null

    if (!this.isValidLessonNumber(lessonNumber)) return null

    try {
      return window.localStorage.getItem(
        `${this.codeKeyPrefix}${lessonNumber}`,
      )
    } catch {
      return null
    }
  }

  saveLessonCode(lessonNumber: number, code: string): void {
    if (!this.isBrowser()) return

    if (!this.isValidLessonNumber(lessonNumber)) return

    try {
      window.localStorage.setItem(
        `${this.codeKeyPrefix}${lessonNumber}`,
        code,
      )
    } catch {
      // Browser storage may be unavailable or full.
    }
  }

  loadTheme(): PracticeTheme | null {
    if (!this.isBrowser()) return null

    try {
      const theme = window.localStorage.getItem(this.themeKey)

      return theme === "dark" || theme === "light"
        ? theme
        : null
    } catch {
      return null
    }
  }

  saveTheme(theme: PracticeTheme): void {
    if (!this.isBrowser()) return

    try {
      window.localStorage.setItem(this.themeKey, theme)
    } catch {
      // Browser storage may be unavailable.
    }
  }

  loadSolvedProblemIds(): number[] | null {
    if (!this.isBrowser()) return null

    try {
      const saved = window.localStorage.getItem(
        this.solvedProblemsKey,
      )

      if (!saved) return null

      const parsed: unknown = JSON.parse(saved)

      if (!Array.isArray(parsed)) return null

      return parsed.filter(
        (value): value is number =>
          typeof value === "number" &&
          Number.isInteger(value) &&
          value > 0,
      )
    } catch {
      return null
    }
  }

  saveSolvedProblemIds(ids: number[]): void {
    if (!this.isBrowser()) return

    try {
      window.localStorage.setItem(
        this.solvedProblemsKey,
        JSON.stringify(ids),
      )
    } catch {
      // Browser storage may be unavailable or full.
    }
  }

  private isValidLessonNumber(
    lessonNumber: number,
  ): boolean {
    return (
      Number.isInteger(lessonNumber) &&
      lessonNumber >= 1 &&
      lessonNumber <= 60
    )
  }
}
