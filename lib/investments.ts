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
  { company: "Auxo Health", note: "AI billing for orthopedic practices", stage: "Pre-Seed", date: "Oct 2026", href: "https://auxohealth.co/" },
  { company: "Brylo", note: "AI for gene editing", stage: "Pre-Seed", href: "https://brylo.ai/" },
  { company: "Crete Labs", note: "Automated checks for robotic tasks", stage: "Pre-Seed", href: "https://www.cretelabs.ai/" },
  { company: "June Automation", note: "AI agents for calls and lead follow-up", stage: "Pre-Seed", href: "https://juneauto.com/" },
  { company: "Memorable", note: "Procedural memory for AI agents", stage: "Pre-Seed", date: "Aug 2026", href: "https://memorable.sh/" },
  { company: "Merchant", note: "Concert and sports ticket comparison", stage: "Pre-Seed", date: "Aug 2026", href: "https://www.merchantgo.com/" },
  { company: "Presonance", note: "Predicting audience reactions to ads", stage: "Pre-Seed", href: "https://presonance.tech/" },
  { company: "Volaren", note: "AI advice and automated investing", stage: "Pre-Seed", date: "Jul 2026", href: "https://www.volaren.ai/" },
]

export const sourced: Investment[] = [
  { company: "Vela Energy", date: "Jul 2026", href: "https://www.velaenergy.ai/" },
  { company: "Wallyworks", date: "Sep 2026", href: "https://www.wallyworks.co/" },
]
