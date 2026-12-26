import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Dan Thomson";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    title: "Dan Thomson",
    subtitle: "Founder & CEO of Sensay. Author, angel investor and explorer of 120+ countries.",
  });
}
