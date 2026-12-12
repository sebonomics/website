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
    "View-of-sunbeams-over-a-rocky-bay.webp",
    "Three-people-on-a-rocky-cliff-by-the-sea.jpg",
    "Waves-below-a-sunlit-rock-arch.webp",
  ]
  const photos = [
    ...ordered.filter(name => files.includes(name)),
    ...files.filter(name => !ordered.includes(name)),
  ]

  if (!photos.length) return <p className="text-muted">Photos coming soon.</p>

  return (
    <div className="grid items-center gap-3 sm:grid-cols-2">
      {photos.map(name => {
        const src = `/photography/${encodeURIComponent(name)}`
        const title = name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ")
        // Hide the film border on this scan while preserving the original file.
        const hasFilmBorder = name === "A-person-standing-on-rocks-above-the-sunlit-ocean.jpg"
        return (
          <a key={name} href={src} className="relative block aspect-[4/3] overflow-hidden rounded-md">
            <Image
              src={src}
              alt={title}
              style={name === "Waves-below-a-sunlit-rock-arch.webp" ? { objectPosition: "center 18%" } : undefined}
              fill
              className={`object-cover motion-safe:transition-opacity hover:opacity-85 ${hasFilmBorder ? "scale-[1.11]" : ""}`}
            />
          </a>
        )
      })}
    </div>
  )
}
