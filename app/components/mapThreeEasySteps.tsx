import { Steps } from "../../.storyblok/types/288756509572394/storyblok-components";
import mapImage from "@/components/mapImage";

const mapThreeEasySteps = (stepblok: Steps) => ({
  image: mapImage(stepblok.image),
  icon: mapImage(stepblok.imageNumber),
  title: stepblok.title,
  subtitle: stepblok.subtitle,
  description: stepblok.description
});
export default mapThreeEasySteps;
