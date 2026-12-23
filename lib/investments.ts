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
  { company: "Auxo Health", note: "Automates insurance approvals and billing for orthopedic clinics", stage: "Pre-Seed", date: "Oct 2026", href: "https://auxohealth.co/" },
  { company: "Brylo", note: "Builds a foundation model for gene editing", stage: "Pre-Seed", href: "https://brylo.ai/" },
  { company: "Crete Labs", note: "Pinpoints why robots fail and turns those failures into training data", stage: "Pre-Seed", href: "https://www.cretelabs.ai/" },
  { company: "June Automation", note: "Answers calls, follows up with leads and runs ads for local businesses", stage: "Pre-Seed", href: "https://juneauto.com/" },
  { company: "Memorable", note: "Helps AI agents remember and reuse the steps that solved a task", stage: "Pre-Seed", date: "Aug 2026", href: "https://memorable.sh/" },
  { company: "Merchant", note: "Compares ticket prices across StubHub, SeatGeek and Ticketmaster", stage: "Pre-Seed", date: "Aug 2026", href: "https://www.merchantgo.com/" },
  { company: "Presonance", note: "Predicts how audiences will react to ads before campaigns go live", stage: "Pre-Seed", href: "https://presonance.tech/" },
  { company: "Volaren", note: "Gives personalized financial advice and manages investments with AI", stage: "Pre-Seed", date: "Jul 2026", href: "https://www.volaren.ai/" },
]

export const sourced: Investment[] = [
  { company: "Vela Energy", date: "Jul 2026", href: "https://www.velaenergy.ai/" },
  { company: "Wallyworks", date: "Sep 2026", href: "https://www.wallyworks.co/" },
]
