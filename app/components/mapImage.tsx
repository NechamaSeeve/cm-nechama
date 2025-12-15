import type { StoryblokAsset } from "../../.storyblok/types/storyblok";

export function mapImage(image?: StoryblokAsset) {
  const src = image?.filename ?? "/placeholder.svg";
  const alt = image?.alt ?? "";
  const imageSize = image?.filename?.match(/(\d+)x(\d+)/);
  const [width, height] = imageSize?.slice(1).map(Number) ?? [800, 600];

  return {
    src,
    alt,
    width,
    height
  };
}
export default mapImage;
