import BoostPerformanceSection, { BoostPerformanceCard } from ".";
import { BoostPerformanceSectionProps } from "./index";
import { BoostPerformance } from "../../../.storyblok/types/288756509572394/storyblok-components";
import SbBoostPerformanceCardItem from "./BoostPerformanceComponents/CardItemMapper";
import { BlokComponent } from "../../../types/sb-types";
import mapImage from "@/components/mapImage";

export interface SbBoostPerformanceSectionProps {
  blok: BoostPerformance;
  component: "boostPerformance";
  isMapper?: boolean;
}

const SbBoostPerformanceSection = ({ blok, isMapper }: BlokComponent<BoostPerformance> & { isMapper?: boolean }) => {
  const {
    title_front,
    title_middle,
    title_end,
    description_mobile,
    description_desktop,
    image,
    cards,
    ...restOfProps
  } = blok;
  const mappedProps: BoostPerformanceSectionProps = {
    title: {
      front: title_front,
      middle: title_middle,
      end: title_end
    },

    description: {
      mobile: description_mobile,
      desktop: description_desktop
    },
    image: mapImage(image),

    ...restOfProps,
    cards: cards
      .filter(cardblok => cardblok.component === "boostPerformanceCardItem")
      .map(cardBlok => SbBoostPerformanceCardItem({ blok: cardBlok, isMapper: true }) as BoostPerformanceCard)
  };
  if (isMapper) return mappedProps;

  return <BoostPerformanceSection {...mappedProps} />;
};

export default SbBoostPerformanceSection;
