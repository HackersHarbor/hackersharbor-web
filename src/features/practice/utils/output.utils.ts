export type ConsoleExecutionStatus =
  | "starting"
  | "completed"
  | "error"

export interface ConsoleOutputOptions {
  output?: string | null
  status: ConsoleExecutionStatus
}

const CONSOLE_DIVIDER = "────────────────────────"

/**
 * Normalizes line endings and removes surrounding whitespace.
 */
export function normalizeOutput(value: string): string {
  return value
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .trim()
}

/**
 * Formats execution output using the original Harbor Console layout.
 */
export function formatConsoleOutput(
  options: ConsoleOutputOptions,
): string {
  const output = options.output?.trim() ?? ""

  const statusLabels: Record<ConsoleExecutionStatus, string> = {
    starting: "Starting Python...",
    completed: "Execution completed",
    error: "Execution error",
  }

  const outputFallbacks: Record<ConsoleExecutionStatus, string> = {
    starting: "Waiting for execution...",
    completed: "(no output)",
    error: "Python execution failed.",
  }

  return [
    "HARBOR CONSOLE",
    CONSOLE_DIVIDER,
    "",
    "YOUR OUTPUT",
    output || outputFallbacks[options.status],
    "",
    "STATUS",
    statusLabels[options.status],
  ].join("\n")
}

/**
 * Formats the initial console state before code is executed.
 */
export function getInitialConsoleOutput(): string {
  return [
    "YOUR OUTPUT",
    "Press Shift + Enter to run your code.",
  ].join("\n")
}

/**
 * Safely converts an unknown execution error into readable text.
 */
export function getExecutionErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message
  }

  if (typeof error === "string") {
    return error
  }

  return "An unexpected execution error occurred."
}
