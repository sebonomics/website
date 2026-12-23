import { writingPostHref, writingPosts } from "@/lib/writing"
import { reading } from "@/lib/reading"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { projects } from "@/lib/projects"

export function ProjectList() {
  return (
    <ul>
      {projects.map(({ slug, title, listing }) => (
        <li key={slug}>
          <Link href={`/projects/${slug}`} className="collection-row">
            <span>
              <span className="block text-foreground">{title}</span>
              <span className="block text-muted">
                <span className="min-[380px]:hidden">{listing.compact}</span>
                <span className="hidden min-[380px]:inline min-[590px]:hidden">{listing.mobile}</span>
                <span className="hidden min-[590px]:inline">{listing.full}</span>
              </span>
            </span>
            <ArrowUpRight aria-hidden="true" className="shrink-0 text-muted" />
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function CollectionRow({ title, detail, href }: { title: string; detail: React.ReactNode; href?: string }) {
  const content = (
    <span>
      <span className="block text-foreground">{title}</span>
      <span className="block text-muted">{detail}</span>
    </span>
  )
  if (!href) return <div className="collection-row">{content}</div>
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="collection-row">
      {content}
      <ArrowUpRight aria-hidden="true" className="shrink-0 text-muted" />
    </a>
  )
}

export function ReadingList() {
  return (
    <>
      {reading.map(item => (
        <CollectionRow key={item.title} title={item.title} href={item.href}
          detail={[item.author, item.kind].filter(Boolean).join(" · ")} />
      ))}
    </>
  )
}

export function WritingList() {
  return (
    <>
      {writingPosts.map(post => (
        <CollectionRow key={post.slug} title={post.title} href={writingPostHref(post.slug)}
          detail={[post.publication, post.date].filter(Boolean).join(" · ")} />
      ))}
    </>
  )
}
