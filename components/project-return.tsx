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

    document.getElementById("projects")?.scrollIntoView({ block: "start" })
  }, [path])

  return null
}
