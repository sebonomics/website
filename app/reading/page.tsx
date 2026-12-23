import type { Metadata } from "next"

import { ReadingList } from "@/components/home-collections"
import { PageShell } from "@/components/page-shell"

export const metadata: Metadata = {
  title: "Reading",
  description: "Essays and threads worth revisiting — Sebastian Tan",
}

export default function ReadingPage() {
  return (
    <PageShell>
      <h1 className="mb-2 border-b border-border pb-2 text-sm text-muted">Reading</h1>
      <ReadingList />
    </PageShell>
  )
}
