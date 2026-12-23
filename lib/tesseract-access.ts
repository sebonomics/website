import "server-only"
import { createDecipheriv, createHmac, timingSafeEqual } from "node:crypto"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

const path = "/projects/tesseract"
const cookie = "tesseract-access"
const lifetime = 60 * 60

function sign(expires: string) {
  return createHmac("sha256", process.env.TESSERACT_SESSION_SECRET!)
    .update(expires + ":" + process.env.TESSERACT_PASSWORD)
    .digest("hex")
}

export async function hasAccess() {
  const token = (await cookies()).get(cookie)?.value
  if (!token || !process.env.TESSERACT_SESSION_SECRET || !process.env.TESSERACT_PASSWORD) return false
  const [expires, signature] = token.split(".")
  if (!signature || !(Number(expires) > Date.now())) return false
  const expected = Buffer.from(sign(expires))
  const actual = Buffer.from(signature)
  return actual.length === expected.length && timingSafeEqual(actual, expected)
}

export async function unlock(form: FormData) {
  "use server"
  const password = process.env.TESSERACT_PASSWORD
  if (!password || !process.env.TESSERACT_SESSION_SECRET || form.get("password") !== password) {
    redirect(path + "?error=1")
  }
  const expires = String(Date.now() + lifetime * 1000)
  ;(await cookies()).set(cookie, expires + "." + sign(expires), {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict",
    path, maxAge: lifetime,
  })
  redirect(path)
}

export function decryptContent(data: Buffer) {
  const key = Buffer.from(process.env.TESSERACT_CONTENT_KEY!, "hex")
  const decipher = createDecipheriv("aes-256-gcm", key, data.subarray(0, 12))
  decipher.setAuthTag(data.subarray(12, 28))
  return Buffer.concat([decipher.update(data.subarray(28)), decipher.final()])
}
