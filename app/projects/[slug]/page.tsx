import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { PageShell } from "@/components/page-shell"
import { projects } from "@/lib/projects"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

async function getProject({ params }: Props) {
  const { slug } = await params
  return projects.find(project => project.slug === slug) ?? notFound()
}

export async function generateMetadata(props: Props) {
  const project = await getProject(props)
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  }
}

export default async function ProjectPost(props: Props) {
  const project = await getProject(props)
  const { figure } = project
  return (
    <PageShell backHref="/#projects">
      <article className="mt-4">
        <header className="mb-5">
          <h1 className="text-base font-normal">{project.title}</h1>
          <p className="mt-3 text-base text-body-text">{project.summary}</p>
        </header>
        <figure className="mb-8">
          <Image src={figure.src} width={figure.width} height={figure.height}
            alt={figure.caption} priority className="h-auto w-full rounded" />
          <figcaption className="mt-2 text-xs leading-5 text-muted">{figure.caption}</figcaption>
        </figure>
        <div className="space-y-5 text-[15px] leading-[1.7]">
          {project.paragraphs.map(text => <p key={text}>{text}</p>)}
          {project.url && <a className="notion-link" href={project.url}>Visit {project.title} ↗</a>}
        </div>
      </article>
      <footer className="mt-14 flex justify-between border-t border-border pt-5 text-[13px] text-muted">
        <Link href="/projects" className="hover:text-foreground">← All projects</Link>
        <a href="#top" className="hover:text-foreground">Back to the top ↑</a>
      </footer>
    </PageShell>
  )
}
