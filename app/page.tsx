import { Photography } from "@/components/photography"
import { HomeCollections } from "@/components/home-collections"
import { PageShell } from "@/components/page-shell"
import { aboutItems } from "@/lib/home"
import { siteUrl } from "@/lib/site"

export default function Home() {
  return (
    <PageShell compact>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Sebastian Tan",
            url: siteUrl,
          }).replace(/</g, "\u003c"),
        }}
      />
      <h1 className="sr-only">Sebastian Tan</h1>
      <HomeCollections photography={<Photography />}>
      <div className="about-copy space-y-4">
        {aboutItems.map((item, index) => (
          <p key={index} className="text-base leading-6 text-muted" dangerouslySetInnerHTML={{ __html: item.html }} />
        ))}
      </div>
      </HomeCollections>
    </PageShell>
  )
}
