import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { seriesBooks, standaloneBooks, type Book } from "@/lib/books";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Books",
  description:
    "Books by Dan Thomson: The City of 2126, the novella Running Fix, and the Digital Immortality trilogy.",
  alternates: { canonical: "/books" },
  openGraph: {
    url: "/books",
    title: "Books | Dan Thomson",
    description:
      "The City of 2126, the novella Running Fix, and a trilogy on digital immortality and mind uploading.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Books | Dan Thomson",
    description:
      "The City of 2126, Running Fix, and the Digital Immortality trilogy.",
  },
};

function BookItem({ book }: { book: Book }) {
  return (
    <li className="flex gap-5">
      <Link
        href={`/books/${book.slug}`}
        className="flex-shrink-0"
        tabIndex={-1}
        aria-hidden="true"
      >
        <Image
          src={book.cover}
          alt=""
          width={book.coverSize[0]}
          height={book.coverSize[1]}
          sizes="112px"
          className="w-20 sm:w-28 h-auto rounded-sm border border-neutral-200"
        />
      </Link>
      <div>
        <div className="text-xs text-neutral-400 uppercase tracking-wider mb-1">
          {book.series
            ? `Book ${book.series} of ${seriesBooks.length}`
            : book.label}
        </div>
        <h3 className="text-lg font-semibold text-neutral-900">
          <Link href={`/books/${book.slug}`} className="link">
            {book.title}
          </Link>
        </h3>
        <p className="text-sm text-neutral-600 mt-2 leading-relaxed">
          {book.description}
        </p>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm mt-3">
          <Link href={`/books/${book.slug}`} className="text-neutral-900 link">
            Read more →
          </Link>
          {book.amazonUrl && (
            <a
              href={book.amazonUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-500 hover:text-neutral-900"
            >
              Buy on Amazon
            </a>
          )}
        </div>
      </div>
    </li>
  );
}

export default function BooksIndex() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Books",
        item: `${SITE_URL}/books`,
      },
    ],
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-16 md:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <h1 className="text-xl md:text-2xl font-semibold text-neutral-900 mb-4">
        Books
      </h1>
      <p className="text-neutral-500 mb-12">
        Five books: a thought experiment about building a new city, a novella
        about what a family inherits, and a trilogy on digital immortality.
      </p>

      <section className="mb-12">
        <h2 className="text-xs font-medium text-neutral-400 uppercase tracking-wider mb-6">
          New books
        </h2>
        <ul className="space-y-8">
          {standaloneBooks.map((book) => (
            <BookItem key={book.slug} book={book} />
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-xs font-medium text-neutral-400 uppercase tracking-wider mb-6">
          The Digital Immortality trilogy
        </h2>
        <ol className="space-y-8">
          {seriesBooks.map((book) => (
            <BookItem key={book.slug} book={book} />
          ))}
        </ol>
      </section>

      <section className="pt-8 mt-12 border-t border-neutral-100 text-sm text-neutral-500">
        More on the ideas behind the books:{" "}
        <Link href="/writing" className="text-neutral-900 link">
          Writing
        </Link>{" "}
        ·{" "}
        <Link href="/about" className="text-neutral-900 link">
          About
        </Link>
        .
      </section>
    </div>
  );
}
