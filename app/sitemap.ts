import type { MetadataRoute } from "next"

import { siteUrl } from "@/lib/site"
import { projects } from "@/lib/projects"
import { writingPosts, writingPostHref } from "@/lib/writing"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const pages = ["", "/library", "/writing", "/reading", "/projects", ...projects.filter(p => p.slug !== "tesseract").map(p => `/projects/${p.slug}`)].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }))

  const posts = writingPosts.filter(post => !post.href).map((post) => ({
    url: `${siteUrl}${writingPostHref(post.slug)}`,
    lastModified: now,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }))

  return [...pages, ...posts]
}
