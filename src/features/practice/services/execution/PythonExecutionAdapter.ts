import type {
  PendingPythonExecution,
  PythonExecutionResult,
  PythonWorkerMessage,
  PythonWorkerRequest,
} from "./ExecutionTypes"

export class PythonExecutionAdapter {
  private worker: Worker | null = null

  private pendingExecutions = new Map<
    string,
    PendingPythonExecution
  >()

  private readonly timeoutDuration = 45000

  private readonly handleMessage = (
    event: MessageEvent<PythonWorkerMessage>,
  ): void => {
    const message = event.data

    if (!message?.id) return

    const pending = this.pendingExecutions.get(message.id)

    if (!pending) return

    this.pendingExecutions.delete(message.id)

    if (message.type === "result") {
      pending.resolve(message.result ?? {})
    } else if (message.type === "error") {
      pending.reject(
        new Error(
          message.error ||
            message.message ||
            "Python worker error.",
        ),
      )
    }
  }

  private readonly handleWorkerError = (
    event: ErrorEvent,
  ): void => {
    const message =
      event.message ||
      "The Python worker failed to start or crashed."

    this.pendingExecutions.forEach(({ reject }) => {
      reject(new Error(message))
    })

    this.pendingExecutions.clear()
  }

  /**
   * Starts the existing Python worker.
   * Call this from a client-side lifecycle, such as useEffect.
   */
  initialize(): void {
    if (this.worker) return

    if (
      typeof window === "undefined" ||
      typeof Worker === "undefined"
    ) {
      return
    }

    const worker = new Worker("/workers/python.worker.js")

    this.worker = worker

    worker.addEventListener("message", this.handleMessage)
    worker.addEventListener("error", this.handleWorkerError)
  }

  /**
   * Executes Python code using the existing worker protocol.
   */
  execute(sourceCode: string): Promise<PythonExecutionResult> {
    const worker = this.worker

    if (!worker) {
      return Promise.reject(
        new Error(
          "Python worker is not available. Refresh the page and try again.",
        ),
      )
    }

    const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`

    return new Promise((resolve, reject) => {
      let settled = false

      let timeout: number

      const finish = (
        callback: (value: any) => void,
        value: any,
      ): void => {
        if (settled) return

        settled = true

        window.clearTimeout(timeout)

        this.pendingExecutions.delete(id)

        callback(value)
      }

      timeout = window.setTimeout(() => {
        finish(
          reject,
          new Error(
            "Python is taking too long to start. The worker may be blocked or unavailable.",
          ),
        )
      }, this.timeoutDuration)

      this.pendingExecutions.set(id, {
        resolve: (result) => finish(resolve, result),
        reject: (error) => finish(reject, error),
      })

      const request: PythonWorkerRequest = {
        id,
        type: "execute",
        code: sourceCode,
      }

      try {
        worker.postMessage(request)
      } catch (error) {
        finish(
          reject,
          error instanceof Error
            ? error
            : new Error(String(error)),
        )
      }
    })
  }

  /**
   * Removes listeners, terminates the worker,
   * and rejects any executions still waiting.
   */
  dispose(): void {
    const worker = this.worker

    if (worker) {
      worker.removeEventListener(
        "message",
        this.handleMessage,
      )

      worker.removeEventListener(
        "error",
        this.handleWorkerError,
      )

      worker.terminate()

      this.worker = null
    }

    this.pendingExecutions.forEach(({ reject }) => {
      reject(new Error("Python worker stopped."))
    })

    this.pendingExecutions.clear()
  }

  get isAvailable(): boolean {
    return this.worker !== null
  }
}
