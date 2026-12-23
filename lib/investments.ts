export type Investment = {
  company: string
  /** e.g. "Pre-seed", "Seed", "Series A" */
  stage?: string
  /** e.g. "Jan 2026" */
  date?: string
  /** short one-liner on what they do */
  note?: string
  href?: string
  /** favicon domain, or a local logo path via `logo` */
  domain?: string
  logo?: string
  initial?: string
  /** "cover" makes the logo fill its tile */
  fit?: "contain" | "cover"
}

// Investments listed on the homepage. Sourced companies stay separate.
export const investments: Investment[] = [
  { company: "Auxo Health", note: "AI agents for orthopedic coding, prior authorization and claims", stage: "Pre-Seed", date: "Oct 2026", href: "https://auxohealth.co/" },
  { company: "Brylo", note: "Gene editing lab developing a foundation model", stage: "Pre-Seed", href: "https://brylo.ai/" },
  { company: "Crete Labs", note: "Physics-based failure detection and post-training data for robotics", stage: "Pre-Seed", href: "https://www.cretelabs.ai/" },
  { company: "June Automation", note: "AI agents that turn missed calls and ad leads into booked appointments", stage: "Pre-Seed", href: "https://juneauto.com/" },
  { company: "Memorable", note: "Procedural memory that turns AI agent traces into reusable workflows", stage: "Pre-Seed", date: "Aug 2026", href: "https://memorable.sh/" },
  { company: "Merchant", note: "AI ticket search and price tracking across five major marketplaces", stage: "Pre-Seed", date: "Aug 2026", href: "https://www.merchantgo.com/" },
  { company: "Presonance", note: "Simulating brain responses to video ads before launch", stage: "Pre-Seed", href: "https://presonance.tech/" },
  { company: "Volaren", note: "AI portfolio management with rebalancing and tax-loss harvesting", stage: "Pre-Seed", date: "Jul 2026", href: "https://www.volaren.ai/" },
]

export const sourced: Investment[] = [
  { company: "Vela Energy", date: "Jul 2026", href: "https://www.velaenergy.ai/" },
  { company: "Wallyworks", date: "Sep 2026", href: "https://www.wallyworks.co/" },
]
