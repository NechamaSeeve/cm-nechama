import { ThankYouModel } from "../../.storyblok/types/288756509572394/storyblok-components";
import mapImage from "./mapImage";
export function mapThankYouModal(blok?: ThankYouModel) {
  if (!blok) {
    console.warn("mapThankYouModal: Received undefined blok");
    return undefined;
  }

  return {
    heading: {
      text: blok.headingText || "",
      textSecondary: blok.headingTextSecondary || ""
    },
    image: mapImage(blok.image)
  };
}
