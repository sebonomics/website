"use client"

import { useEffect } from "react"

export function RevealProjects() {
  useEffect(() => {
    if (window.location.hash !== "#projects") return
    const section = document.querySelector<HTMLDetailsElement>("details#projects")
    if (!section) return
    section.open = true
    section.scrollIntoView({ block: "nearest" })
  }, [])
  return null
}
