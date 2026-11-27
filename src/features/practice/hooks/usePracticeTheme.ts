"use client"

import { useCallback, useEffect, useState } from "react"

import { PracticeProgressService } from "../services/progress/PracticeProgressService"

import type { PracticeTheme } from "../repositories/PracticeProgressRepository"

export function usePracticeTheme() {
  const [service] = useState(
    () => new PracticeProgressService(),
  )

  const [theme, setThemeState] = useState<PracticeTheme>("light")
  const [themeHydrated, setThemeHydrated] = useState(false)

  useEffect(() => {
    const savedTheme = service.loadTheme()

    if (savedTheme) {
      setThemeState(savedTheme)
    }

    setThemeHydrated(true)
  }, [service])

  useEffect(() => {
    if (!themeHydrated) return

    service.saveTheme(theme)
  }, [theme, themeHydrated, service])

  const setTheme = useCallback((nextTheme: PracticeTheme) => {
    setThemeState(nextTheme)
  }, [])

  const toggleTheme = useCallback(() => {
    setThemeState((current) =>
      current === "dark" ? "light" : "dark",
    )
  }, [])

  return {
    theme,
    darkMode: theme === "dark",
    themeHydrated,
    setTheme,
    toggleTheme,
  }
}
