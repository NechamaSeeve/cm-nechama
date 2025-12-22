import { BuildingBlockCard } from "../../.storyblok/types/288756509572394/storyblok-components";
import mapImage from "./mapImage";

export function mapBuildingBlockCard(cardblok: BuildingBlockCard) {
  return {
    title: cardblok.title,
    description: cardblok.description,
    icon: mapImage(cardblok.image)
  };
}
