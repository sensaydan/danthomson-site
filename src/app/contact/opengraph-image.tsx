import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Contact Dan Thomson";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    title: "Contact Dan Thomson",
    subtitle: "Book a call, send an email or connect on social.",
  });
}
