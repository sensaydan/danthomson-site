import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { bookLabel, books, getBook } from "@/lib/books";
import { SITE_URL } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams() {
  return books.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) return {};
  const url = `/books/${book.slug}`;
  return {
    title: book.title,
    description: book.description,
    alternates: { canonical: url },
    openGraph: {
      url,
      title: `${book.title} | Dan Thomson`,
      description: book.description,
      type: "book",
    },
    twitter: {
      card: "summary_large_image",
      title: `${book.title} | Dan Thomson`,
      description: book.description,
    },
  };
}

export default async function BookPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) notFound();

  const canonical = `${SITE_URL}/books/${book.slug}`;

  const bookSchema = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: book.title,
    url: canonical,
    author: {
      "@type": "Person",
      name: "Dan Thomson",
      url: SITE_URL,
    },
    description: book.description,
    image: `${SITE_URL}${book.cover}`,
    ...(book.isbn ? { isbn: book.isbn } : {}),
    ...(book.amazonUrl
      ? {
          workExample: [
            {
              "@type": "Book",
              url: book.amazonUrl,
              bookFormat: "https://schema.org/Paperback",
              potentialAction: {
                "@type": "BuyAction",
                target: book.amazonUrl,
              },
            },
          ],
        }
      : {}),
  };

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
      { "@type": "ListItem", position: 3, name: book.title, item: canonical },
    ],
  };

  const index = books.indexOf(book);
  const prev = books[index - 1];
  const next = books[index + 1];

  return (
    <div className="max-w-2xl mx-auto px-6 py-16 md:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bookSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <nav className="text-xs text-neutral-400 mb-6">
        <Link href="/books" className="hover:text-neutral-900">
          ← All books
        </Link>
      </nav>

      <div className="flex flex-col-reverse gap-8 sm:flex-row sm:justify-between">
        <div>
          <div className="text-xs text-neutral-400 uppercase tracking-wider mb-2">
            {bookLabel(book)}
          </div>
          <h1 className="text-2xl md:text-3xl font-semibold text-neutral-900 mb-3">
            {book.title}
          </h1>
          <p className="text-neutral-500 mb-8">{book.tagline}</p>

          <section className="mb-10">
            <p className="text-neutral-700 leading-relaxed">
              {book.description}
            </p>
          </section>

          {book.amazonUrl && (
            <section className="mb-10">
              <h2 className="text-xs font-medium text-neutral-400 uppercase tracking-wider mb-3">
                Where to buy
              </h2>
              <a
                href={book.amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-900 link text-sm"
              >
                Buy on Amazon →
              </a>
            </section>
          )}
        </div>
        <Image
          src={book.cover}
          alt={`Cover of ${book.title}`}
          width={book.coverSize[0]}
          height={book.coverSize[1]}
          sizes="208px"
          priority
          className="w-40 sm:w-52 h-auto self-start flex-shrink-0 rounded-sm border border-neutral-200 mb-10"
        />
      </div>

      <section className="mb-12">
        <h2 className="text-xs font-medium text-neutral-400 uppercase tracking-wider mb-3">
          About the author
        </h2>
        <p className="text-sm text-neutral-600 leading-relaxed">
          Dan Thomson is the founder and CEO of{" "}
          <a
            href="https://sensay.io"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-900 link"
          >
            Sensay
          </a>
          , a company building AI digital replicas that preserve human
          knowledge, personality, and wisdom.{" "}
          <Link href="/about" className="text-neutral-900 link">
            More about Dan
          </Link>
          .
        </p>
      </section>

      <section className="pt-8 border-t border-neutral-100 flex flex-wrap justify-between gap-4 text-sm">
        <div>
          {prev && (
            <Link
              href={`/books/${prev.slug}`}
              className="text-neutral-900 link"
            >
              ← {prev.title}
            </Link>
          )}
        </div>
        <div className="text-right">
          {next && (
            <Link
              href={`/books/${next.slug}`}
              className="text-neutral-900 link"
            >
              {next.title} →
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
