import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Investing | Dan Thomson";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    title: "Investing",
    subtitle: "For founders building in technology and crypto.",
  });
}
