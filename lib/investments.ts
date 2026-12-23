export type Investment = {
  company: string
  /** e.g. "Pre-seed", "Seed", "Series A" */
  stage?: string
  /** e.g. "Jan 2026" */
  date?: string
  /** short one-liner on what they do */
  note?: string
  mobileNote?: string
  fullNote?: string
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
  { company: "Auxo Health", note: "AI billing for orthopedic clinics", mobileNote: "AI coding and claims for orthopedic clinics", fullNote: "AI agents that code orthopedic visits, request prior approvals and file claims", stage: "Pre-Seed", date: "Oct 2026", href: "https://auxohealth.co/" },
  { company: "Brylo", note: "Foundation model for gene editing", mobileNote: "AI lab building a gene editing foundation model", fullNote: "San Francisco biotech lab building a foundation model for gene editing", stage: "Pre-Seed", href: "https://brylo.ai/" },
  { company: "Crete Labs", note: "Physics-based robot failure detection", mobileNote: "Physics models that detect robotic failures", fullNote: "Physics models that flag robot failures and generate data for post-training", stage: "Pre-Seed", href: "https://www.cretelabs.ai/" },
  { company: "June Automation", note: "AI receptionists for local businesses", mobileNote: "AI receptionists that book jobs from calls", fullNote: "AI agents that answer calls, follow up with leads and book appointments", stage: "Pre-Seed", href: "https://juneauto.com/" },
  { company: "Memorable", note: "Workflow memory for AI agents", mobileNote: "AI agents that learn workflows from past runs", fullNote: "Memory for AI agents that turns past runs into workflows they can reuse", stage: "Pre-Seed", date: "Aug 2026", href: "https://memorable.sh/" },
  { company: "Merchant", note: "Ticket prices across five platforms", mobileNote: "Live ticket price tracking across five sites", fullNote: "AI ticket search that compares prices and tracks drops across five sites", stage: "Pre-Seed", date: "Aug 2026", href: "https://www.merchantgo.com/" },
  { company: "Presonance", note: "Modeling brain responses to video ads", mobileNote: "Predicting brain responses to video ads", fullNote: "Simulations of how viewers’ brains respond to video ads before launch", stage: "Pre-Seed", href: "https://presonance.tech/" },
  { company: "Volaren", note: "AI portfolios with tax-loss harvesting", mobileNote: "AI portfolio rebalancing and tax-loss harvesting", fullNote: "AI portfolio management that rebalances holdings and harvests tax losses", stage: "Pre-Seed", date: "Jul 2026", href: "https://www.volaren.ai/" },
]

export const sourced: Investment[] = [
  { company: "Vela Energy", date: "Jul 2026", href: "https://www.velaenergy.ai/" },
  { company: "Wallyworks", date: "Sep 2026", href: "https://www.wallyworks.co/" },
]
