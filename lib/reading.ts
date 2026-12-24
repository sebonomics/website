export type Reading = {
  title: string
  author?: string
  source?: string
  /** e.g. "Essay", "Book", "Talk" — rendered as a pill */
  kind?: string
  href?: string
  /** favicon domain, or a local logo path via `logo` */
  domain?: string
  logo?: string
  initial?: string
  /** "cover" makes the logo fill its tile */
  fit?: "contain" | "cover"
}

/**
 * Papers, essays, and threads worth revisiting. Add rows here and they show up on /reading.
 *
 * Example:
 * {
 *   title: "The Ultimate Engine of Progress",
 *   author: "Jane Doe",
 *   kind: "Essay",
 *   href: "https://example.com/essay",
 *   domain: "example.com",
 * },
 */
export const reading: Reading[] = [
  {
    title: "Attention Is All You Need",
    author: "Ashish Vaswani et al.",
    kind: "Paper",
    source: "arXiv",
    href: "https://arxiv.org/abs/1706.03762",
  },
  {
    title: "Language Models are Few-Shot Learners",
    author: "Tom B. Brown et al.",
    kind: "Paper",
    source: "arXiv",
    href: "https://arxiv.org/abs/2005.14165",
  },
  {
    title: "How to Earn a Billion Dollars",
    author: "Paul Graham",
    kind: "Essay",
    source: "Website",
    href: "https://paulgraham.com/earn.html",
    logo: "/yc.png",
    fit: "cover",
  },
  {
    title: "Competition is for Losers",
    author: "Peter Thiel",
    kind: "Essay",
    source: "The Wall Street Journal",
    href: "https://www.wsj.com/articles/peter-thiel-competition-is-for-losers-1410535536",
    domain: "wsj.com",
  },
  {
    title: "How to Get Rich",
    author: "Naval Ravikant",
    kind: "Thread",
    source: "X",
    href: "https://x.com/naval/status/1002103360646823936",
    domain: "x.com",
  },
  {
    title: "China Could Win Taiwan",
    author: "David Sacks",
    kind: "Essay",
    source: "Foreign Affairs",
    href: "https://www.foreignaffairs.com/taiwan/china-could-win-taiwan-without-fighting",
    domain: "foreignaffairs.com",
  },
]

export const books: Reading[] = [
  {
    title: "Zero to One",
    author: "Peter Thiel",
    source: "Penguin Random House",
    href: "https://www.penguinrandomhouse.com/books/234730/zero-to-one-by-peter-thiel-with-blake-masters/9780804139304/",
  },
  {
    title: "The Republic",
    author: "Plato",
    source: "Project Gutenberg",
    href: "https://www.gutenberg.org/ebooks/1497",
  },
  {
    title: "Steve Jobs",
    author: "Walter Isaacson",
    source: "Simon & Schuster",
    href: "https://www.simonandschuster.com/books/Steve-Jobs/Walter-Isaacson/9781982176860",
  },
]
