"use client"

import { useCallback, useEffect, useState } from "react"

import {
  CodeExecutionService,
  type SupportedPracticeLanguage,
} from "../services/execution/CodeExecutionService"

import type {
  PythonExecutionResult,
} from "../services/execution/ExecutionTypes"

interface ExecuteOptions {
  language?: SupportedPracticeLanguage
}

interface UseCodeExecutionReturn {
  running: boolean
  available: boolean
  result: PythonExecutionResult | null
  error: string | null
  execute: (
    code: string,
    options?: ExecuteOptions,
  ) => Promise<PythonExecutionResult | null>
  clearResult: () => void
}

export function useCodeExecution(): UseCodeExecutionReturn {
  const [service] = useState(
    () => new CodeExecutionService(),
  )

  const [running, setRunning] = useState(false)
  const [available, setAvailable] = useState(false)

  const [result, setResult] =
    useState<PythonExecutionResult | null>(null)

  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    service.initialize()
    setAvailable(service.isAvailable)

    return () => {
      service.dispose()
    }
  }, [service])

  const execute = useCallback(
    async (
      code: string,
      options: ExecuteOptions = {},
    ): Promise<PythonExecutionResult | null> => {
      if (running) return null

      setRunning(true)
      setError(null)
      setResult(null)

      try {
        const executionResult = await service.execute({
          language: options.language ?? "python",
          code,
        })

        setResult(executionResult)

        return executionResult
      } catch (executionError) {
        const message =
          executionError instanceof Error
            ? executionError.message
            : String(executionError)

        setError(message)

        return null
      } finally {
        setRunning(false)
        setAvailable(service.isAvailable)
      }
    },
    [running, service],
  )

  const clearResult = useCallback(() => {
    setResult(null)
    setError(null)
  }, [])

  return {
    running,
    available,
    result,
    error,
    execute,
    clearResult,
  }
}
