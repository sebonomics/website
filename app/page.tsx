import { HomeSections } from "@/components/site-nav"
import { PageShell } from "@/components/page-shell"
import { siteUrl } from "@/lib/site"

export default function Home() {
  return (
    <PageShell profile="home">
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
      <HomeSections />
    </PageShell>
  )
}
