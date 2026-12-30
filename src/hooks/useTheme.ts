import { useEffect, useState } from "react"

export type Theme = "light" | "dark"

const STORAGE_KEY = "ah-portfolio-theme"

function readStoredTheme(): Theme | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === "light" || saved === "dark" ? saved : null
  } catch {
    return null
  }
}

function getInitialTheme(): Theme {
  const docTheme = document.documentElement.dataset.theme
  if (docTheme === "light" || docTheme === "dark") return docTheme
  const saved = readStoredTheme()
  if (saved) return saved
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

export default function useTheme() {
  const [theme, setThemeState] = useState<Theme>(getInitialTheme)
  const [explicit, setExplicit] = useState<boolean>(() => readStoredTheme() !== null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    if (explicit) return
    const media = window.matchMedia("(prefers-color-scheme: dark)")
    const handleChange = (event: MediaQueryListEvent) => {
      setThemeState(event.matches ? "dark" : "light")
    }
    media.addEventListener("change", handleChange)
    return () => media.removeEventListener("change", handleChange)
  }, [explicit])

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark"
    setExplicit(true)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Storage may be unavailable in restricted browsing contexts.
    }
    document.documentElement.dataset.theme = next
    setThemeState(next)
  }

  return { theme, toggleTheme }
}
