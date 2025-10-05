'use client'

import { useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light'
  const stored = localStorage.getItem('theme')
  if (stored === 'light' || stored === 'dark') return stored
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  return prefersDark ? 'dark' : 'light'
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('light')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const initial = getInitialTheme()
    setTheme(initial)
    document.documentElement.classList.toggle('dark', initial === 'dark')
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted) {
      document.documentElement.classList.toggle('dark', theme === 'dark')
    }
  }, [theme, mounted])

  function toggleTheme() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    localStorage.setItem('theme', next)
  }

  if (!mounted) {
    return (
      <button
        type="button"
        className="px-2 py-1 rounded border border-neutral-300 dark:border-neutral-700 text-xs transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-900"
      >
        ☾
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Alternar tema"
      title={theme === 'dark' ? 'Mudar para claro' : 'Mudar para escuro'}
      className="px-2 py-1 rounded border text-xs transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-900"
    >
      {theme === 'dark' ? '☀︎' : '☾'}
    </button>
  )
}


