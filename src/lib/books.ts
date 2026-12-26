// Book data. Titles, descriptions, and purchase URLs come from the existing
// projects page (verified against the actual Amazon listings referenced there).
// No reviews, awards, testimonials, or excerpts are asserted here.

export type Book = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  series?: number; // position in the Digital Immortality trilogy, if part of it
  label?: string; // shown instead of the series position for standalone books
  publishedYear?: number;
  amazonUrl?: string; // buy links are hidden until this is set
  isbn?: string;
};

export const books: Book[] = [
  {
    slug: "immortality-in-a-digital-age",
    title: "Immortality in a Digital Age",
    tagline: "Book one of the trilogy.",
    description:
      "An exploration of how we might live on as digital copies of ourselves, and the benefits and issues that may come with it.",
    series: 1,
    amazonUrl:
      "https://www.amazon.com/Immortality-Digital-Age-ourselves-benefits/dp/1700712934",
    isbn: "1700712934",
  },
  {
    slug: "the-digital-afterlife",
    title: "The Digital Afterlife: Exploring Mind Uploading",
    tagline: "Book two of the trilogy.",
    description:
      "A deeper look at the future of human consciousness and the frontier where mind melds with technology.",
    series: 2,
    amazonUrl:
      "https://www.amazon.com/Digital-Afterlife-Exploring-Mind-Uploading/dp/B0BZ6SVZNP",
  },
  {
    slug: "endless-life-after-upload",
    title: "Endless — Life After Upload",
    tagline: "Book three of the trilogy.",
    description:
      "The final book in the trilogy. A philosophical exploration of what happens after we upload our minds — identity, meaning, and existence in a digital realm.",
    series: 3,
    amazonUrl: "https://amzn.eu/d/0bQOK2Zn",
  },
  {
    slug: "the-city-of-2126",
    title: "The City of 2126",
    label: "Non-fiction",
    tagline: "Finding the Best Place on Earth to Build a New Independent City.",
    description:
      "Every city in history was an accident. What would it take to build one on purpose? A thought experiment that starts with the whole planet, narrows it by climate, law, money and people, then scores seven real coastlines and names one.",
    publishedYear: 2026,
  },
  {
    slug: "running-fix",
    title: "Running Fix",
    label: "Fiction · Novella",
    tagline: "A novella to read in a single evening.",
    description:
      "Andreas Manos built a shipping line in Piraeus from one leased hull. When his daughter asks him for one reason behind fifty years of decisions, he finds he has none he can say. A short, quiet novel about what a family inherits and what it cannot.",
    publishedYear: 2026,
  },
];

export const seriesBooks = books.filter((b) => b.series);
export const standaloneBooks = books.filter((b) => !b.series);

export function bookLabel(book: Book): string {
  return book.series
    ? `Book ${book.series} of ${seriesBooks.length} · Digital Immortality series`
    : (book.label ?? "Book");
}

export function getBook(slug: string): Book | undefined {
  return books.find((b) => b.slug === slug);
}
