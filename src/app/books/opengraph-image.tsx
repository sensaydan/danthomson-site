import { seriesBooks, standaloneBooks } from "@/lib/books";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Books by Dan Thomson";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    title: "Books by Dan Thomson",
    subtitle: "Non-fiction, a novella and the Digital Immortality trilogy.",
    covers: [...standaloneBooks, ...seriesBooks].map((b) => b.cover),
  });
}
