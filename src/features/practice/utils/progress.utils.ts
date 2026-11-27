/**
 * Calculates the completion percentage used by the Practice workspace.
 *
 * The result is rounded to a whole number and never exceeds 100%.
 */
export function calculateProgressPercentage(
  completedCount: number,
  totalCount: number,
): number {
  if (!Number.isFinite(completedCount) || !Number.isFinite(totalCount)) {
    return 0
  }

  if (totalCount <= 0 || completedCount <= 0) {
    return 0
  }

  return Math.round(
    (Math.min(completedCount, totalCount) / totalCount) * 100,
  )
}

/**
 * Returns the number of completed items, without exceeding the total.
 */
export function getCompletedCount(
  completedItems: readonly number[],
  totalCount: number,
): number {
  if (totalCount <= 0) return 0

  return Math.min(
    completedItems.length,
    totalCount,
  )
}

/**
 * Checks whether a specific lesson number is in the completed list.
 */
export function isLessonCompleted(
  completedLessons: readonly number[],
  lessonNumber: number,
): boolean {
  return completedLessons.includes(lessonNumber)
}

/**
 * Adds a lesson to the completed list without creating duplicates.
 */
export function addCompletedLesson(
  completedLessons: readonly number[],
  lessonNumber: number,
): number[] {
  if (
    !Number.isInteger(lessonNumber) ||
    lessonNumber < 1 ||
    completedLessons.includes(lessonNumber)
  ) {
    return [...completedLessons]
  }

  return [...completedLessons, lessonNumber]
}
