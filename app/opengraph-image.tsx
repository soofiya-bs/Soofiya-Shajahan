import { site } from "@/content/site";
import { ogImage, ogSize } from "@/lib/og";

export const alt = site.title;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("I build AI tools real people use to save time.", "Used at three colleges and a training academy");
}
