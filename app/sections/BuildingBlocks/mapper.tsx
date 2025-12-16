import BuildingBlocksSection from ".";
import { BuildingBlocksSectionProps } from "./index";
import { BuildingBlock } from "../../../.storyblok/types/288756509572394/storyblok-components";
import { BlokComponent } from "../../../types/sb-types";
import { mapBuildingBlockCard } from "@/components/mapBuildingBlock";

const SbBuildingBlocksSection = ({ blok, isMapper }: BlokComponent<BuildingBlock> & { isMapper?: boolean }) => {
  const {
    titleDesktop,
    titleMobile,

    buildBlockCard,
    ...restOfProps
  } = blok;

  const mappedProps: BuildingBlocksSectionProps = {
    ...restOfProps,

    titleDesktop: titleDesktop,
    titleMobile: titleMobile,

    cards: buildBlockCard.map(mapBuildingBlockCard)
  };
  if (isMapper) return mappedProps;

  return <BuildingBlocksSection {...mappedProps} />;
};

export default SbBuildingBlocksSection;
