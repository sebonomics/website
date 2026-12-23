import Link from "next/link"
import type { ReactNode } from "react"
import { SocialLinks } from "@/components/socials"
import { ThemeToggle } from "@/components/theme-toggle"

export function PageShell({ children, compact = false, backHref, contentClassName }: { children: ReactNode; compact?: boolean; backHref?: string; contentClassName?: string }) {
  return (
    <div id="top" className="atmospheric-page relative isolate min-h-dvh wide-home">
      <header className="pt-8 sm:pt-12">
        <div className="mx-auto w-full max-w-xl px-6 sm:px-4">
          <div className="flex items-center justify-between gap-2">
            {backHref ? (
              <Link href={backHref} className="site-name hover:text-muted">← Back</Link>
            ) : (
              <Link href="/" className="site-name site-identity">Sebastian Tan</Link>
            )}
            <div className="header-actions flex shrink-0 items-center gap-3">
              <SocialLinks variant="icons" className="social-header" iconClassName="size-[14px]" />
              <ThemeToggle className="shrink-0" />
            </div>
          </div>
        </div>
      </header>
      <main className={contentClassName ?? `page-content mx-auto w-full max-w-xl px-6 pb-16 sm:px-4 ${compact ? "compact-home" : "pt-8"}`}>
        {children}
      </main>
    </div>
  )
}
