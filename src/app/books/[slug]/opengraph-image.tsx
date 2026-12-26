import { notFound } from "next/navigation";
import { books, getBook } from "@/lib/books";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Book cover and title";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return books.map((b) => ({ slug: b.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const book = getBook((await params).slug);
  if (!book) notFound();
  return ogImage({
    title: book.title,
    subtitle: book.series
      ? `Digital Immortality trilogy, book ${book.series}. By Dan Thomson.`
      : `${book.label}. By Dan Thomson.`,
    covers: [book.cover],
  });
}
