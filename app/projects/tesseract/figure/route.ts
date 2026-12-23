import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { decryptContent, hasAccess } from "@/lib/tesseract-access"

export async function GET() {
  const headers = { "Cache-Control": "private, no-store", "Content-Type": "image/png" }
  if (!(await hasAccess())) return new Response(null, { status: 403, headers })
  const image = await readFile(join(process.cwd(), "private/tray.enc"))
  return new Response(new Uint8Array(decryptContent(image)), { headers })
}
