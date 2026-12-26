import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Writing | Dan Thomson";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    title: "Writing",
    subtitle: "Digital immortality, AI, Web3 and building things that outlast us.",
  });
}
