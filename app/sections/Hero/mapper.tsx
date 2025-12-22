import { mapImage } from "@/components/mapImage";
import { HeroSectionProps } from ".";
import HeroSection from ".";
import type { Hero } from "../../../.storyblok/types/288756509572394/storyblok-components";
import { BlokComponent } from "../../../types/sb-types";
import { mapJoinWaitingListForm } from "@/components/mapForm";

const SbHeroSection = ({ blok, isMapper }: BlokComponent<Hero> & { isMapper?: boolean }) => {
  const { joinWaitingListForm, image, ...restOfProps } = blok;

  const formBlok = joinWaitingListForm?.[0];

  const mappedProps: HeroSectionProps = {
    ...restOfProps,
    image: mapImage(image),

    joinWaitingListForm: mapJoinWaitingListForm(formBlok)
  };

  if (isMapper) return mappedProps;

  return <HeroSection {...mappedProps} />;
};

export default SbHeroSection;
