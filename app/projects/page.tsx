import { ProjectList } from "@/components/home-collections"
import { PageShell } from "@/components/page-shell"

export const metadata = { title: "Projects", alternates: { canonical: "/projects" } }

export default function ProjectsPage() {
  return (
    <PageShell>
      <h1 className="border-b border-border pb-2 text-sm text-muted">Projects</h1>
      <ProjectList />
    </PageShell>
  )
}
