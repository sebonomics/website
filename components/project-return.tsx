"use client"

import { usePathname } from "next/navigation"
import { useLayoutEffect, useRef } from "react"

// The root layout persists through both Link navigation and browser history.
export function ProjectReturn() {
  const path = usePathname()
  const previous = useRef(path)

  useLayoutEffect(() => {
    const fromPost = previous.current.startsWith("/projects/")
    previous.current = path
    if (!fromPost || path !== "/") return

    const projects = document.querySelector<HTMLDetailsElement>("details#projects")
    if (projects) {
      projects.open = true
      projects.scrollIntoView({ block: "nearest" })
    }
  }, [path])

  return null
}
