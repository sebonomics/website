import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { decryptContent, hasAccess, unlock } from "@/lib/tesseract-access"
import Image from "next/image"
import styles from "./article.module.css"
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
  const { figure, sections } = project
  const projectDate = (
    <time className={styles.date} dateTime={project.date}>
      {new Date(project.date + "-01").toLocaleDateString("en-US", {
        month: "long", year: "numeric", timeZone: "UTC",
      })}
    </time>
  )
  const contents = (
    <ol>
      {sections.map(({ id, label }) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
    </ol>
  )
  return (
    <PageShell backHref="/" headerClassName={styles.header} contentClassName={styles.page}>
      <div className={styles.layout}>
        <nav aria-label="In This Article" className={styles.sidebar}>
          <p>In This Article</p>
          {contents}
        </nav>
        <article className={styles.post}>
          <header>
            {projectDate}
            <h1>{project.headline}</h1>
            <p>{project.subtitle}</p>
          </header>
          <figure>
            <div className="project-image" data-project={project.slug}>
              <Image src={figure.src} width={figure.width} height={figure.height}
                alt={figure.caption} priority />
            </div>
            <figcaption>{figure.caption}</figcaption>
          </figure>
          <details className={styles.contents}>
            <summary>In This Article{projectDate}</summary>
            {contents}
          </details>
          <div className={styles.prose}>
            {paragraphs.map((text, index) => {
              const section = sections.find(item => item.start === index)
              return (
                <div key={index}>
                  {section && <h2 id={section.id}>{section.label}</h2>}
                  <p>{text}</p>
                </div>
              )
            })}
          </div>
        </article>
      </div>
    </PageShell>
  )
}
