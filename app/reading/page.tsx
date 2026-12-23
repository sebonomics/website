import type { Metadata } from "next"

import { ReadingList } from "@/components/home-collections"
import { PageShell } from "@/components/page-shell"

export const metadata: Metadata = {
  title: "Reading",
  description: "Books worth re-reading — Sebastian Tan",
}

export default function ReadingPage() {
  return (
    <PageShell>
      <h1 className="mb-2 border-b border-border pb-2 text-sm text-muted">Reading</h1>
      <ReadingList />
    </PageShell>
  )
}
