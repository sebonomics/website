import { readdirSync } from "node:fs"
import path from "node:path"
import Image from "next/image"

export function Photography() {
  const files = readdirSync(path.join(process.cwd(), "public", "photography"), { withFileTypes: true })
    .filter(file => file.isFile() && !file.name.startsWith(".") && /\.(jpe?g|png|webp|avif)$/i.test(file.name))
    .map(file => file.name)
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))

  const ordered = [
    "A-person-standing-on-rocks-above-the-sunlit-ocean.jpg",
    "Three-people-on-a-rocky-cliff-by-the-sea.jpg",
    "A-person-standing-on-a-tiled-roof-at-night.webp",
    "A-person-seated-on-a-rooftop-facing-a-lit-tower.webp",
    "Two-friends-by-the-lit-bridge-at-night.webp",
    "Three-friends-in-front-of-the-bridge-at-night.webp",
  ]
  const photos = [
    ...ordered.filter(name => files.includes(name)),
    ...files.filter(name => !ordered.includes(name)),
  ]

  if (!photos.length) return <p className="text-muted">Photos coming soon.</p>

  return (
    <div className="photo-grid grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
      {photos.map(name => {
        const src = `/photography/${encodeURIComponent(name)}`
        const title = name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ")
        return (
          <a key={name} href={src} className="relative block aspect-[4/3] overflow-hidden rounded-md">
            <Image
              src={src}
              alt={title}
              fill
              className="object-cover motion-safe:transition-opacity hover:opacity-85"
            />
          </a>
        )
      })}
    </div>
  )
}
