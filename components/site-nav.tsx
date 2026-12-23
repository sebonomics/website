import { fellowships } from "@/lib/fellowships"
import { experience } from "@/lib/home"
import { ChevronDown } from "lucide-react"
import { CollectionRow, ProjectList, ReadingList, WritingList } from "@/components/home-collections"

export function HomeSections() {
  const sections = [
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
    { title: "Writing", content: <WritingList /> },
    {
      title: "Learning",
      content: (
        <CollectionRow
          title="LLM Pre-Training in 35 Minutes"
          detail="Zachary Huang · YouTube"
          href="https://www.youtube.com/watch?v=qLEBXkHb_w4&t=326s"
        />
      ),
    },
  ]

  return (
    <div className="mt-8 mb-10">
      {sections.map(({ title, content }) => (
        <details id={title.toLowerCase()} key={title} className="group border-t border-border last:border-b">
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
