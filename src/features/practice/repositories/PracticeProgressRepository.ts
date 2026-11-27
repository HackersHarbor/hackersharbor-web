export type PracticeTab =
  | "Learn"
  | "Examples"
  | "Exercises"
  | "Quiz"
  | "Reference"

export type PracticeTheme = "dark" | "light"

export interface PracticeProgressData {
  clearedLessons: number[]
  selectedLessonNumber: number
  activeTab: PracticeTab
  savedAt?: number
}

export interface PracticeProgressRepository {
  loadProgress(): PracticeProgressData | null
  saveProgress(progress: PracticeProgressData): void

  loadLessonCode(lessonNumber: number): string | null
  saveLessonCode(lessonNumber: number, code: string): void

  loadTheme(): PracticeTheme | null
  saveTheme(theme: PracticeTheme): void

  loadSolvedProblemIds(): number[] | null
  saveSolvedProblemIds(ids: number[]): void
}
