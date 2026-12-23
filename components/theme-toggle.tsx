"use client"

import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"

import { applyTheme } from "@/lib/theme"

export function ThemeToggle({ className = "" }: { className?: string }) {
  const [dark, setDark] = useState(true)

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"))
  }, [])

  const toggle = () => {
    const next = !dark
    setDark(next)
    applyTheme(next)
  }

  const Icon = dark ? Moon : Sun

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
      className={`flex size-6 items-center justify-center rounded text-faint transition-colors hover:bg-hover hover:text-foreground ${className}`}
    >
      <Icon className="size-[15px]" strokeWidth={1.75} />
    </button>
  )
}
