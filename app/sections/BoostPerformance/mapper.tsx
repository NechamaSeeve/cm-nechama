import BoostPerformanceSection from ".";
import { BoostPerformanceSectionProps } from "./index";
import { BoostPerformance } from "../../../.storyblok/types/288756509572394/storyblok-components";
import { BlokComponent } from "../../../types/sb-types";
import mapImage from "@/components/mapImage";
import { mapBoostPerformanceCardItem } from "@/components/mapBoostPerformance";

const SbBoostPerformanceSection = ({ blok, isMapper }: BlokComponent<BoostPerformance> & { isMapper?: boolean }) => {
  const { description_mobile, description_desktop, image, cards, ...restOfProps } = blok;
  const mappedProps: BoostPerformanceSectionProps = {
    description: {
      mobile: description_mobile,
      desktop: description_desktop
    },
    image: mapImage(image),

    ...restOfProps,
    cards: cards.map(mapBoostPerformanceCardItem)
  };
  if (isMapper) return mappedProps;

  return <BoostPerformanceSection {...mappedProps} />;
};

export default SbBoostPerformanceSection;
