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
  { company: "Auxo Health", note: "Orthopedic CPT and ICD-10 coding", mobileNote: "AI coding for orthopedic CPT and ICD-10 claims", fullNote: "Orthopedic CPT and ICD-10 coding, prior authorization and claims automation", stage: "Pre-Seed", date: "Oct 2026", href: "https://auxohealth.co/" },
  { company: "Brylo", note: "Gene editing foundation model", mobileNote: "Foundation model for genomic editing", fullNote: "San Francisco AI lab developing a foundation model for genome editing", stage: "Pre-Seed", href: "https://brylo.ai/" },
  { company: "Crete Labs", note: "Physics-based robot fault detection", mobileNote: "Physics-based failure detection for robots", fullNote: "Physics-based fault detection and post-training data generation for robotics", stage: "Pre-Seed", href: "https://www.cretelabs.ai/" },
  { company: "June Automation", note: "Voice AI for appointment booking", mobileNote: "Voice AI for lead qualification and booking", fullNote: "Voice agents for inbound calls, lead qualification and appointment scheduling", stage: "Pre-Seed", href: "https://juneauto.com/" },
  { company: "Memorable", note: "Agent memory from execution traces", mobileNote: "Procedural memory from agent execution traces", fullNote: "Procedural memory that turns agent execution traces into reusable workflows", stage: "Pre-Seed", date: "Aug 2026", href: "https://memorable.sh/" },
  { company: "Merchant", note: "Cross-market ticket price tracking", mobileNote: "Ticket price aggregation across five markets", fullNote: "AI ticket search and price aggregation across five ticket marketplaces", stage: "Pre-Seed", date: "Aug 2026", href: "https://www.merchantgo.com/" },
  { company: "Presonance", note: "Neural response modeling for ads", mobileNote: "Neural response simulation for video ads", fullNote: "Predictive modeling of neural responses to video ads before campaign launch", stage: "Pre-Seed", href: "https://presonance.tech/" },
  { company: "Volaren", note: "Tax-aware portfolio rebalancing", mobileNote: "Portfolio rebalancing and tax-loss harvesting", fullNote: "Tax-loss harvesting and automated rebalancing to target portfolio weights", stage: "Pre-Seed", date: "Jul 2026", href: "https://www.volaren.ai/" },
]

export const sourced: Investment[] = [
  { company: "Vela Energy", date: "Jul 2026", href: "https://www.velaenergy.ai/" },
  { company: "Wallyworks", date: "Sep 2026", href: "https://www.wallyworks.co/" },
]
