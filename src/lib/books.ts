// Book data. Titles, descriptions, and purchase URLs come from the existing
// projects page (verified against the actual Amazon listings referenced there).
// No reviews, awards, testimonials, or excerpts are asserted here.

export type Book = {
  slug: string;
  cover: string; // path under /public
  coverSize: [width: number, height: number];
  title: string;
  tagline: string;
  description: string;
  series?: number; // position in the Digital Immortality trilogy, if part of it
  label?: string; // shown instead of the series position for standalone books
  publishedYear?: number;
  amazonUrl?: string; // buy links are hidden if this is missing
  isbn?: string;
};

export const books: Book[] = [
  {
    slug: "immortality-in-a-digital-age",
    cover: "/covers/immortality-in-a-digital-age.jpg",
    coverSize: [500, 750],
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
    cover: "/covers/the-digital-afterlife.jpg",
    coverSize: [333, 500],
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
    cover: "/covers/endless-life-after-upload.jpg",
    coverSize: [800, 1192],
    title: "Endless: Life After Upload",
    tagline: "Book three of the trilogy.",
    description:
      "The final book in the trilogy. A philosophical exploration of what happens after we upload our minds: identity, meaning, and existence in a digital realm.",
    series: 3,
    amazonUrl: "https://amzn.eu/d/0bQOK2Zn",
  },
  {
    slug: "the-city-of-2126",
    cover: "/covers/the-city-of-2126.jpg",
    coverSize: [800, 1280],
    title: "The City of 2126",
    label: "Non-fiction",
    tagline: "Finding the Best Place on Earth to Build a New Independent City.",
    description:
      "Every city in history was an accident. What would it take to build one on purpose? A thought experiment that starts with the whole planet, narrows it by climate, law, money and people, then scores seven real coastlines and names one.",
    publishedYear: 2026,
    amazonUrl: "https://amzn.eu/d/038nm3BR",
  },
  {
    slug: "running-fix",
    cover: "/covers/running-fix.jpg",
    coverSize: [800, 1280],
    title: "Running Fix",
    label: "Fiction · Novella",
    tagline: "A novella to read in a single evening.",
    description:
      "Andreas Manos built a shipping line in Piraeus from one leased hull. When his daughter asks him for one reason behind fifty years of decisions, he finds he has none he can say. A short, quiet novel about what a family inherits and what it cannot.",
    publishedYear: 2026,
    amazonUrl: "https://amzn.eu/d/08MyAM0W",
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
