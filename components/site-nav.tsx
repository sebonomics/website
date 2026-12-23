import { investments } from "@/lib/investments"
import { fellowships } from "@/lib/fellowships"
import { experience } from "@/lib/home"
import { CollectionRow, ProjectList, ReadingList, WritingList } from "@/components/home-collections"

export function HomeSections() {
  const sections = [
    { title: "Projects", content: <ProjectList /> },
    {
      title: "Investments",
      content: investments.map(({ company, stage, date, href }) => (
        <CollectionRow key={company} title={company} href={href}
          detail={[stage, date].filter(Boolean).join(" · ")} />
      )),
    },
    {
      title: "Fellowships",
      content: fellowships.map(({ name, description, href }) => (
        <CollectionRow key={name} title={name} detail={description} href={href} />
      )),
    },
    {
      title: "Experience",
      content: experience.filter(row => !row.hidden).map(({ company, role, href }) => (
        <CollectionRow key={company} title={company} detail={role} href={href} />
      )),
    },
    { title: "Reading", content: <ReadingList /> },
    {
      title: "Watching",
      hidden: true,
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
    <div className="mt-10 mb-10 space-y-[30px]">
      {sections.filter(section => !section.hidden).map(({ title, content }) => (
        <section id={title.toLowerCase()} key={title} className="scroll-mt-6">
          <h2 className="mb-1 border-b border-border pb-2">{title}</h2>
          {content}
        </section>
      ))}
    </div>
  )
}
