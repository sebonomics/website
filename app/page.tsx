import { HomeSections } from "@/components/site-nav"
import { ContributionChart } from "@/components/contribution-chart"
import { PageShell } from "@/components/page-shell"
import { intro } from "@/lib/home"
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
      <ContributionChart />
      <p className="text-pretty text-[15px] leading-[1.6] font-normal text-foreground/85 tracking-normal">{intro}</p>
      <HomeSections />
    </PageShell>
  )
}
