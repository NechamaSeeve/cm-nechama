import { ThankYouModal } from "../../.storyblok/types/288756509572394/storyblok-components";
import mapImage from "./mapImage";
export function mapThankYouModal(blok: ThankYouModal) {
  return {
    heading: blok.heading,
    image: mapImage(blok.image)
  };
}
