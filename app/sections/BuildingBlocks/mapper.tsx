import BuildingBlocksSection from ".";
import { BuildingBlocksSectionProps } from "./index";
import { BuildingBlock } from "../../../.storyblok/types/288756509572394/storyblok-components";
import { BlokComponent } from "../../../types/sb-types";
import mapImage from "@/components/mapImage";
export interface SbBuildingBlocksSectionProps {
  blok: BuildingBlock;
  component: "buildingBlocks";
  isMapper?: boolean;
}

const SbBuildingBlocksSection = ({ blok, isMapper }: BlokComponent<BuildingBlock> & { isMapper?: boolean }) => {
  const {
    titleDesktop_first,
    titleDesktop_middle,
    titleDesktop_end,
    titleMobile_first,
    titleMobile_middle,
    titleMobile_end,
    buildBlockCard,
    ...restOfProps
  } = blok;

  const mappedProps: BuildingBlocksSectionProps = {
    ...restOfProps,

    titleDesktop: {
      first: titleDesktop_first,
      middle: titleDesktop_middle,
      end: titleDesktop_end
    },
    titleMobile: {
      first: titleMobile_first,
      middle: titleMobile_middle,
      end: titleMobile_end
    },

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    cards: buildBlockCard.map((cardblok: any) => ({
      title: cardblok.title,
      description: cardblok.description,
      icon: mapImage(cardblok.image)
    }))
  };
  if (isMapper) return mappedProps;

  return <BuildingBlocksSection {...mappedProps} />;
};

export default SbBuildingBlocksSection;
