import type { Metadata } from "next"
import { WritingList } from "@/components/home-collections"
import { PageShell } from "@/components/page-shell"

export const metadata: Metadata = {
  title: "Writing",
  description: "Essays and writing by Sebastian Tan",
}

export default function WritingPage() {
  return (
    <PageShell>
      <h1 className="mb-2 border-b border-border pb-2 text-sm text-muted">Writing</h1>
      <WritingList />
    </PageShell>
  )
}
