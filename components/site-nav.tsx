import type { ReactNode } from "react"
import { fellowships } from "@/lib/fellowships"
import { experience } from "@/lib/home"
import { ChevronDown } from "lucide-react"
import { CollectionRow, ProjectList, ReadingList, WritingList } from "@/components/home-collections"

export function HomeSections({ bio }: { bio: ReactNode }) {
  const sections = [
    { title: "About", id: "bio", content: bio },
    { title: "Projects", content: <ProjectList /> },
    {
      title: "Fellowships",
      content: fellowships.map(({ name, description, href }) => (
        <CollectionRow key={name} title={name} detail={description} href={href} />
      )),
    },
    {
      title: "Experience",
      content: experience.map(({ company, role, href }) => (
        <CollectionRow key={company} title={company} detail={role} href={href} />
      )),
    },
    { title: "Reading", content: <ReadingList /> },
    {
      title: "Watching",
      content: (
        <CollectionRow
          title="LLM Pre-Training in 35 Minutes"
          detail="Zachary Huang · YouTube"
          href="https://www.youtube.com/watch?v=qLEBXkHb_w4&t=326s"
        />
      ),
    },
    { title: "Writing", content: <WritingList /> },
  ]

  return (
    <div className="mt-8 mb-10">
      {sections.map(({ title, content, id }) => (
        <details id={id ?? title.toLowerCase()} key={title} className="group border-t border-border last:border-b">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between text-base font-normal hover:text-muted [&::-webkit-details-marker]:hidden">
            {title}
            <ChevronDown aria-hidden="true" className="size-4 text-muted group-open:rotate-180 motion-safe:transition-transform" />
          </summary>
          <div className="pb-4">{content}</div>
        </details>
      ))}
    </div>
  )
}
