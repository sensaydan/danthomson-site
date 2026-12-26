import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Speaking | Dan Thomson";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    title: "Speaking",
    subtitle: "TEDAI, Web Summit, TOKEN2049, HR Tech and more.",
  });
}
