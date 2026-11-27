import type { PythonExecutionResult } from "./ExecutionTypes"
import { PythonExecutionAdapter } from "./PythonExecutionAdapter"

export type SupportedPracticeLanguage =
  | "python"
  | "javascript"
  | "html"
  | "css"
  | "sql"
  | "java"
  | "c"
  | "cpp"

export interface CodeExecutionRequest {
  language: SupportedPracticeLanguage
  code: string
}

export interface CodeExecutor {
  initialize(): void
  execute(code: string): Promise<PythonExecutionResult>
  dispose(): void
  readonly isAvailable: boolean
}

export class CodeExecutionService {
  private readonly pythonAdapter: CodeExecutor

  constructor(
    pythonAdapter: CodeExecutor = new PythonExecutionAdapter(),
  ) {
    this.pythonAdapter = pythonAdapter
  }

  initialize(): void {
    this.pythonAdapter.initialize()
  }

  async execute(
    request: CodeExecutionRequest,
  ): Promise<PythonExecutionResult> {
    if (request.language !== "python") {
      throw new Error(
        `Execution for ${request.language} is not available yet.`,
      )
    }

    return this.pythonAdapter.execute(request.code)
  }

  dispose(): void {
    this.pythonAdapter.dispose()
  }

  get isAvailable(): boolean {
    return this.pythonAdapter.isAvailable
  }
}
