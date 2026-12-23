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
  { company: "Auxo Health", note: "AI billing for orthopedic clinics", stage: "Pre-Seed", date: "Oct 2026", href: "https://auxohealth.co/" },
  { company: "Brylo", note: "Foundation model for gene editing", stage: "Pre-Seed", href: "https://brylo.ai/" },
  { company: "Crete Labs", note: "Physics-based robot failure detection", stage: "Pre-Seed", href: "https://www.cretelabs.ai/" },
  { company: "June Automation", note: "AI receptionists for local businesses", stage: "Pre-Seed", href: "https://juneauto.com/" },
  { company: "Memorable", note: "Workflow memory for AI agents", stage: "Pre-Seed", date: "Aug 2026", href: "https://memorable.sh/" },
  { company: "Merchant", note: "Ticket prices across five platforms", stage: "Pre-Seed", date: "Aug 2026", href: "https://www.merchantgo.com/" },
  { company: "Presonance", note: "Modeling brain responses to video ads", stage: "Pre-Seed", href: "https://presonance.tech/" },
  { company: "Volaren", note: "AI portfolios with tax-loss harvesting", stage: "Pre-Seed", date: "Jul 2026", href: "https://www.volaren.ai/" },
]

export const sourced: Investment[] = [
  { company: "Vela Energy", date: "Jul 2026", href: "https://www.velaenergy.ai/" },
  { company: "Wallyworks", date: "Sep 2026", href: "https://www.wallyworks.co/" },
]
