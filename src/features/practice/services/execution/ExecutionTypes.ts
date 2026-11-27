/**
 * Result returned by the existing Python Web Worker.
 * Optional properties preserve compatibility with the current worker response.
 */
export interface PythonExecutionResult {
  success?: boolean
  text?: string
  error?: string
  type?: string
  [key: string]: unknown
}

/**
 * A pending execution registered against a worker request ID.
 */
export interface PendingPythonExecution {
  resolve: (result: PythonExecutionResult) => void
  reject: (error: Error) => void
}

/**
 * Messages received from the Python Web Worker.
 */
export interface PythonWorkerMessage {
  id?: string
  type?: 'result' | 'error' | string
  result?: PythonExecutionResult
  error?: string
  message?: string
}

/**
 * Message sent to the existing Python Web Worker.
 */
export interface PythonWorkerRequest {
  id: string
  type: 'execute'
  code: string
}
