import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { decryptContent, hasAccess, unlock } from "@/lib/tesseract-access"
import Image from "next/image"
import { notFound } from "next/navigation"
import { PageShell } from "@/components/page-shell"
import { projects } from "@/lib/projects"

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ error?: string }> }

export const dynamic = "force-dynamic"

async function getProject({ params }: Props) {
  const { slug } = await params
  return projects.find(project => project.slug === slug) ?? notFound()
}

export async function generateMetadata(props: Props) {
  const project = await getProject(props)
  return {
    title: project.title,
    robots: project.slug === "tesseract" ? { index: false, follow: false } : undefined,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  }
}

export default async function ProjectPost(props: Props) {
  const project = await getProject(props)
  if (project.slug === "tesseract" && !(await hasAccess())) {
    const { error } = await props.searchParams
    return (
      <PageShell backHref="/">
        <h1 className="mt-4 text-base">Tesseract</h1>
        <form action={unlock} className="mt-5 max-w-sm">
          <label htmlFor="password" className="block text-muted">Project password</label>
          <div className="mt-2 flex gap-2">
            <input id="password" name="password" type="password" required
              autoComplete="current-password" className="min-w-0 flex-1 rounded border border-border px-3 py-2 text-base" />
            <button className="rounded bg-foreground px-4 text-background">Unlock</button>
          </div>
          {error && <p role="alert" className="mt-2 text-muted">Incorrect password. Try again.</p>}
        </form>
      </PageShell>
    )
  }
  const paragraphs: readonly string[] = project.slug === "tesseract"
    ? JSON.parse(decryptContent(await readFile(join(process.cwd(), "private/article.enc"))).toString())
    : project.paragraphs
  const { figure } = project
  return (
    <PageShell backHref="/">
      <article className="mt-4">
        <header className="mb-5">
          <div className="flex items-baseline justify-between gap-4">
            <h1 className="text-base font-normal">{project.title}</h1>
            {project.url && (
              <a href={project.url} className="text-[13px] text-muted hover:text-foreground">
                Visit site ↗
              </a>
            )}
          </div>
          <p className="mt-3 text-base text-body-text">{project.summary}</p>
        </header>
        <figure className="mb-8">
          <Image src={figure.src} width={figure.width} height={figure.height}
            alt={figure.caption} priority className="h-auto w-full rounded" />
          <figcaption className="mt-2 text-xs leading-5 text-muted">{figure.caption}</figcaption>
        </figure>
        <div className="space-y-5 text-[15px] leading-[1.7]">
          {paragraphs.map(text => <p key={text}>{text}</p>)}
        </div>
      </article>
    </PageShell>
  )
}
