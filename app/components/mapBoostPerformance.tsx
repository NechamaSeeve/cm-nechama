import type { BoostPerformanceCardItem } from "../../.storyblok/types/288756509572394/storyblok-components";
import mapImage from "@/components/mapImage";

export function mapBoostPerformanceCardItem(card: BoostPerformanceCardItem) {
  return {
    title: card.title,
    description: card.description,
    image: mapImage(card.image)
  };
}
