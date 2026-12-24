import { PageShell } from "@/components/page-shell"
import { LibrarySections } from "@/components/site-nav"

export const metadata = {
  title: "Library",
  description: "Videos, books, papers, essays, and threads from Sebastian Tan’s library.",
  alternates: { canonical: "/library" },
}

export default function Library() {
  return (
    <PageShell profile="library">
      <LibrarySections />
    </PageShell>
  )
}
