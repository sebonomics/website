import styles from "./hardware.module.css"
import { House, Library } from "lucide-react"
import { ContributionChart } from "@/components/contribution-chart"
import { intro } from "@/lib/home"
import Link from "next/link"
import type { ReactNode } from "react"
import { SocialLinks } from "@/components/socials"
import { ThemeToggle } from "@/components/theme-toggle"

export function PageShell({ children, profile, backHref, headerClassName, contentClassName }: { children: ReactNode; profile?: "home" | "library"; backHref?: string; headerClassName?: string; contentClassName?: string }) {
  const inLibrary = profile === "library"
  const Icon = inLibrary ? House : Library
  const label = inLibrary ? "Home" : "Library"
  return (
    <div id="top" className="atmospheric-page relative isolate min-h-dvh wide-home">
      {profile && <div aria-hidden="true" className={styles.hardware} />}
      <header className={`pt-8 sm:pt-12 ${headerClassName ?? ""}`}>
        <div className="mx-auto w-full max-w-xl px-6 sm:px-4">
          <div className="flex items-center justify-between gap-2">
            {backHref ? (
              <Link href={backHref} className="site-name hover:text-muted">← Back</Link>
            ) : (
              <Link href="/" className="site-name site-identity">Sebastian Tan</Link>
            )}
            <div className="header-actions flex shrink-0 items-center gap-3">
              <SocialLinks variant="icons" className="social-header" iconClassName="size-[14px]" />
              <Link href={inLibrary ? "/" : "/library"} title={label} aria-label={label}
                className="inline-flex size-6 items-center justify-center rounded text-faint transition-colors hover:bg-hover hover:text-foreground">
                <Icon aria-hidden="true" size={16} strokeWidth={1.75} />
              </Link>
              <ThemeToggle className="shrink-0" />
            </div>
          </div>
        </div>
      </header>
      <main className={contentClassName ?? `page-content mx-auto w-full max-w-xl px-6 pb-16 sm:px-4 ${profile ? "compact-home" : "pt-8"}`}>
        {profile && (
          <>
            <h1 className="sr-only">{inLibrary ? "Library" : "Sebastian Tan"}</h1>
            <ContributionChart />
            <p className="text-pretty text-[15px] leading-[1.6] font-normal text-foreground/85 tracking-normal">{intro}</p>
          </>
        )}
        {children}
      </main>
    </div>
  )
}
