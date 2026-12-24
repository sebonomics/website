"use client"

import { useEffect, useRef, useState } from "react"
import styles from "./ascii-chip.module.css"

type Point = [number, number]
const step = 6
const stripScale = (width: number) => Math.min(width / 360, 1.22)

// Cache the etched board. Only signals and the pointer highlight change per frame.
function etch(width: number, height: number, right: boolean, parts: Model[]) {
  const plate = document.createElement("canvas")
  plate.width = width * 2
  plate.height = height * 2
  const ctx = plate.getContext("2d")!
  ctx.scale(2, 2)
  ctx.font = "8px monospace"
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.fillStyle = "white"
  const cols = Math.ceil(width / step)
  const rows = Math.ceil(height / step)
  const paths: Point[][] = []
  const glyph = (x: number, y: number, char: string, alpha: number) => {
    ctx.globalAlpha = alpha
    ctx.fillText(char, x * step, y * step)
  }
  for (let y = 0; y < rows; y += 2) {
    for (let x = 0; x < cols; x += 2) {
      glyph(x, y, x % 10 || y % 10 ? "." : "+", .18)
    }
  }

  // Route parallel lanes through 45-degree bends, with occasional via terminals.
  function trace(x: number, y: number, dx: number, dy: number, length: number, bend: number, offset: number) {
    const points: Point[] = []
    for (let i = 0; i < length; i++) {
      const turn = i >= bend && i < bend + Math.abs(offset) ? Math.sign(offset) : 0
      x += dx + turn * dy
      y += dy + turn * dx
      const char = turn ? (turn > 0 ? "\\" : "/") : dx ? "-" : "|"
      glyph(x, y, i === length - 1 ? "o" : char, i === length - 1 ? .43 : .21)
      points.push([x * step, y * step])
    }
    paths.push(points)
  }

  // Use independent routing seeds so the two PCB patterns never mirror each other.
  let seed = right ? 673 : 122
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647
  for (let y = -5; y < rows + 36; y += 33) {
    const x = Math.round(cols * (.24 + random() * .52))
    for (const sign of [-1, 1]) {
      for (let pin = -6; pin <= 6; pin += 2) {
        trace(x + pin, y, 0, sign, 16, 3 + (pin + 6) / 2, sign * 6)
        trace(x, y + pin, sign, 0, cols, 5 + Math.abs(pin), sign * 7)
      }
    }
  }
  if (parts.length) collage(ctx, width, height, right, parts, random)
  return { plate, paths }
}

// Render each ASCII model once at a readable type size before downsampling.
// The silhouette of each scanline doubles as a collision mask for packing.
function sprite(rows: string[]) {
  const canvas = document.createElement("canvas")
  const spans = rows.map(row => [Math.max(0, row.search(/[^ ]/)), row.length])
  const start = Math.min(...spans.filter(([, end]) => end).map(([x]) => x))
  const columns = Math.max(...spans.map(([, end]) => end)) - start
  canvas.width = columns * 3
  canvas.height = rows.length * 5
  const ctx = canvas.getContext("2d")!
  ctx.font = "bold 5.5px monospace"
  ctx.fillStyle = "white"
  ctx.textBaseline = "middle"
  rows.forEach((row, y) => {
    for (let x = start; x < row.length; x++) {
      if (row[x] === " ") continue
      const rim = x === spans[y][0] || x === row.length - 1 ||
        !rows[y - 1]?.[x]?.trim() || !rows[y + 1]?.[x]?.trim()
      ctx.globalAlpha = rim ? .98 : .12 + " .:-=+x#%@".indexOf(row[x]) * .094
      ctx.fillText(row[x], (x - start) * 3, y * 5 + 2.5)
    }
  })
  return {
    glyphs: rows, canvas, aspect: 1.5 * rows.length / columns,
    spans: spans.map(([x, end]) => [(x - start) / columns, (end - start) / columns]),
  }
}

type Model = ReturnType<typeof sprite>
function collage(ctx: CanvasRenderingContext2D, width: number, height: number, right: boolean,
                 parts: Model[], random: () => number) {
  const unit = 3 * stripScale(width)
  const cols = Math.floor(width / unit)
  const rows = Math.floor(height / unit)
  const occupied = new Uint8Array(cols * rows)
  // Reserve only the printed cells. Pack smaller devices into the open
  // corners, including the space below the diagonal edge of each tray.
  const firstDetail = 90
  const closeup = parts[firstDetail + Number(right)].glyphs
  const span = Math.min(width, 470)
  const start = right ? Math.round(175 * stripScale(width)) : 0
  const inset = Math.ceil(1.36 * span / unit)
  const pitch = span / closeup.length
  const left = right ? width - span : 0
  const top = start - (right ? .17 : .1) * span
  ctx.font = "bold " + (pitch * 1.53) + "px monospace"
  closeup.forEach((line, j) => {
    const y = top + (j + .5) * pitch * 1.5
    const fade = Math.min(1, (closeup.length - j) / 18)
    for (let i = 0; i < line.length; i++) {
      const char = line[i]
      if (char === " ") continue
      const x = left + (i + .5) * pitch
      const row = Math.floor(y / unit), col = Math.floor(x / unit)
      if (fade > .32) {
        for (let k = Math.max(0, row - 2); k <= Math.min(rows - 1, row + 2); k++) {
          occupied.fill(1, k * cols + Math.max(0, col - 2), k * cols + Math.min(cols, col + 3))
        }
      }
      const tone = " .:-=+x#%@".indexOf(char)
      // Both trays use the same shading, with extra weight on component details.
      ctx.globalAlpha = fade * (tone < 0 ? 1 : Math.min(1, .08 + tone * .15))
      ctx.fillText(char, x, y)
      if (tone >= 6) ctx.fillText(char, x, y)
    }
  })

  const place = (id: number, x: number, y: number, size: number) => {
    const model = parts[id]
    const h = Math.ceil(size * model.aspect)
    if (x < 0 || x + size > cols || y < 0 || y + h > rows) return false
    const bands: Point[] = []
    for (let j = 0; j < h; j++) {
      const exploded = id === 2 || id === 4
      const [a, b] = exploded ? [0, 1] : model.spans[Math.floor(j * model.spans.length / h)]
      const from = x + Math.floor(size * a)
      const to = x + Math.ceil(size * b)
      for (let k = from; k < to; k++) if (occupied[(y + j) * cols + k]) return false
      bands.push([from, to])
    }
    for (let j = 0; j < h; j++) {
      const [from, to] = bands[j]
      for (let dy = -1; dy <= 1; dy++) {
        const row = y + j + dy
        if (row < 0 || row >= rows) continue
        occupied.fill(1, row * cols + Math.max(0, from - 1), row * cols + Math.min(cols, to + 1))
      }
      ctx.clearRect(from * unit, (y + j) * unit, (to - from) * unit, unit + 1)
    }
    ctx.save()
    ctx.translate(x * unit, y * unit)
    ctx.imageSmoothingQuality = "high"
    ctx.globalAlpha = size > 30 ? 1 : .95
    ctx.drawImage(model.canvas, 0, 0, size * unit, h * unit)
    // Restore white highlights lost when shrinking the fine strokes.
    ctx.globalCompositeOperation = "lighter"
    ctx.globalAlpha = size > 30 ? .55 : .35
    ctx.drawImage(model.canvas, 0, 0, size * unit, h * unit)
    ctx.restore()
    return true
  }

  // Give each CAD assembly a dedicated space. Service racks are taller
  // than the PCIe cards, and the exploded tray needs room between layers.
  const anchors = right
    ? [[5, 4, 76], [9, 61, 60], [3, 97, 47], [2, 153, 58],
       [8, 234, 70], [7, 304, 42], [14, 403, 69], [1, 467, 81]]
    : [[0, 4, 53], [6, 82, 72], [13, 139, 72], [11, 198, 44],
       [4, 265, 62], [10, 350, 69], [12, 394, 43], [15, 489, 68]]
  anchors.forEach(([id, y, size], i) => {
    const x = Math.round((cols - size) * ((i + Number(right)) % 2 ? .91 : .09))
    const target = y + (y * unit >= start ? inset : 0)
    for (let n = 0; n < 50; n++) {
      const delta = Math.ceil(n / 2) * (n % 2 ? 1 : -1)
      if (place(id, x, target + delta, size)) break
    }
  })

  // The remaining single-part views are partitioned between the two sides.
  // Fit each silhouette once, trying larger scales before using a smaller gap.
  const details = right
    ? [28, 27, 17, 22, 21, 26, 23, 29, 31, 35, 36, 39]
    : [16, 18, 19, 25, 32, 37, 20, 24, 30, 33, 34, 38]
  for (const id of details) {
    for (let attempt = 0; attempt < 800; attempt++) {
      const size = Math.max(15, 51 - Math.floor(attempt / 75) * 4)
      const x = Math.floor(random() * (cols - size))
      const y = Math.floor(random() * rows)
      if (place(id, x, y, size)) break
    }
  }
  // Place each of the additional CAD cutouts once, on alternating sides.
  for (let id = 40 + Number(right); id < firstDetail; id += 2) {
    for (let attempt = 0; attempt < 1600; attempt++) {
      const size = Math.max(10, 35 - Math.floor(attempt / 90) * 3)
      if (place(id, Math.floor(random() * (cols - size)), Math.floor(random() * rows), size)) break
    }
  }

  // Smaller gaps get unique chip floorplans with different pad banks and traces.
  ctx.save()
  ctx.scale(unit, unit)
  ctx.font = "1.9px monospace"
  for (let trial = 0; trial < 5000; trial++) {
    const w = 6 + Math.floor(random() * 15)
    const h = 5 + Math.floor(random() * 12)
    const x = Math.floor(random() * (cols - w)), y = Math.floor(random() * (rows - h))
    const top = y
    let free = true
    for (let row = y; row < y + h && free; row++) {
      const index = row * cols + x
      if (occupied.subarray(index, index + w).includes(1)) free = false
    }
    if (!free) continue
    ctx.clearRect(x, top, w, h)
    const density = .48 + random() * .34
    const bus = 2 + Math.floor(random() * (w - 4))
    for (let j = 0; j < h; j++) {
      const index = (y + j) * cols + x
      occupied.fill(1, index, index + w)
      for (let i = 1; i < w - 1; i++) {
        const side = i === 1 || i === w - 2
        const end = j === 0 || j === h - 1
        const pad = (side && j % 2) || (end && i % 2)
        const tile = i < bus ? (j % 4 !== 0) : (i % 3 !== 0)
        const char = pad ? (side ? "=" : "I") : side || end ? " " :
          i === bus ? "|" : tile ? "#X+:"[Math.floor(random() * 4)] : "."
        ctx.globalAlpha = pad ? density : density * .68
        ctx.fillText(char, x + i + .5, top + j + .5)
      }
    }
  }
  ctx.restore()

}

function Circuit({ right = false, parts }: { right?: boolean; parts: Model[] }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const el = canvas.current!
    const ctx = el.getContext("2d")
    if (!ctx) return
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    let timer: number | undefined
    let redraw: (() => void) | undefined
    let pointer: Point | null = null
    function move(e: PointerEvent) {
      const box = el.getBoundingClientRect()
      const x = e.clientX - box.left
      pointer = x >= 0 && x < box.width ? [x, e.clientY] : null
    }
    const update = () => {
      window.clearInterval(timer)
      const w = el.clientWidth, h = el.clientHeight
      redraw = undefined
      if (!w || !h || document.hidden) return
      el.width = w * 2
      el.height = h * 2
      const length = Math.max(h, Math.ceil(1640 * stripScale(w) + 1.36 * Math.min(w, 470)))
      const { plate, paths } = etch(w, length, right, parts)
      ctx.setTransform(2, 0, 0, 2, 0, 0)
      ctx.font = "bold 9px monospace"
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      const range = document.documentElement.scrollHeight - h
      const paint = () => {
        const offset = range > 0 ? Math.round((length - h) * Math.min(1, Math.max(0, window.scrollY / range))) : 0
        ctx.clearRect(0, 0, w, h)
        ctx.globalAlpha = 1
        ctx.drawImage(plate, 0, -offset, w, length)
        if (pointer && !motion.matches) {
          const [x, y] = pointer
          const glow = ctx.createRadialGradient(x, y, 0, x, y, 110)
          glow.addColorStop(0, "white")
          glow.addColorStop(1, "transparent")
          ctx.globalCompositeOperation = "destination-in"
          ctx.fillStyle = glow
          ctx.fillRect(0, 0, w, h)
          ctx.globalCompositeOperation = "source-over"
          ctx.drawImage(plate, 0, -offset, w, length)
        }
        if (motion.matches) return
        const time = performance.now() / 85
        ctx.fillStyle = "white"
        paths.forEach((path, index) => {
          const head = Math.floor((time + index * 37) % (path.length + 100))
          for (let i = 0; i < 6; i++) {
            const point = path[head - i]
            if (!point || point[1] < offset || point[1] > offset + h) continue
            ctx.globalAlpha = .9 - .15 * i
            ctx.fillText(i ? "." : "+", point[0], point[1] - offset)
          }
        })
      }
      redraw = paint
      paint()
      if (!motion.matches) timer = window.setInterval(paint, 60)
    }
    const scroll = () => redraw?.()
    window.addEventListener("scroll", scroll)
    const observer = new ResizeObserver(update)
    observer.observe(el)
    observer.observe(document.body)
    window.addEventListener("pointermove", move)
    motion.addEventListener("change", update)
    document.addEventListener("visibilitychange", update)
    return () => {
      window.clearInterval(timer)
      observer.disconnect()
      window.removeEventListener("scroll", scroll)
      window.removeEventListener("pointermove", move)
      motion.removeEventListener("change", update)
      document.removeEventListener("visibilitychange", update)
    }
  }, [right, parts])
  return <canvas ref={canvas} className={styles.board + " " + (right ? styles.right : styles.left)} aria-hidden="true" />
}

export function AsciiChip() {
  const [parts, setParts] = useState<Model[]>([])
  useEffect(() => {
    const desktop = matchMedia("(min-width: 960px)")
    const request = new AbortController()
    const load = () => {
      if (!desktop.matches) return
      desktop.removeEventListener("change", load)
      fetch("/board-art.json", { signal: request.signal })
        .then(response => response.json())
        .then((data: string[][]) => setParts(data.map(sprite)))
        .catch(() => { /* Keep the procedural chips if the artwork is unavailable. */ })
    }
    desktop.addEventListener("change", load)
    load()
    return () => {
      desktop.removeEventListener("change", load)
      request.abort()
    }
  }, [])
  return <><Circuit parts={parts} /><Circuit right parts={parts} /></>
}
