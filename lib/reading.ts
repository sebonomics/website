export type Reading = {
  title: string
  author?: string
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
 * Books on the reading list. Add rows here and they show up on /reading.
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
    title: "Zero to One",
    author: "Peter Thiel",
    href: "https://www.penguinrandomhouse.com/books/234730/zero-to-one-by-peter-thiel-with-blake-masters/9780804139304/",
  },
  {
    title: "The Republic",
    author: "Plato",
    href: "https://www.gutenberg.org/ebooks/1497",
  },
  {
    title: "Steve Jobs",
    author: "Walter Isaacson",
    href: "https://www.simonandschuster.com/books/Steve-Jobs/Walter-Isaacson/9781982176860",
  },
]

export const essays: Reading[] = [
  {
    title: "How to Earn a Billion Dollars",
    author: "Paul Graham",
    kind: "Essay",
    href: "https://paulgraham.com/earn.html",
    logo: "/yc.png",
    fit: "cover",
  },
  {
    title: "Competition is for Losers",
    author: "Peter Thiel",
    kind: "Essay",
    href: "https://www.wsj.com/articles/peter-thiel-competition-is-for-losers-1410535536",
    domain: "wsj.com",
  },
  {
    title: "The Allegory of the Cave",
    author: "Plato",
    kind: "Essay",
    href: "https://web.sbu.edu/theology/bychkov/plato%20republic%207.pdf",
    domain: "sbu.edu",
  },
  {
    title: "How to Get Rich",
    author: "Naval Ravikant",
    kind: "Thread",
    href: "https://x.com/naval/status/1002103360646823936",
    domain: "x.com",
  },
  {
    title: "China Could Win Taiwan",
    author: "David Sacks",
    kind: "Essay",
    href: "https://www.foreignaffairs.com/taiwan/china-could-win-taiwan-without-fighting",
    domain: "foreignaffairs.com",
  },
]
