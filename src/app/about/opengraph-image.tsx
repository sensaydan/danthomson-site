import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "About Dan Thomson";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    title: "About Dan Thomson",
    subtitle: "Philosopher turned entrepreneur. Founder & CEO of Sensay, author and explorer of 120+ countries.",
  });
}
