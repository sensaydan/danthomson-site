import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Projects | Dan Thomson";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    title: "Projects",
    subtitle: "Sensay, ventures past and present, books and angel investing.",
  });
}
