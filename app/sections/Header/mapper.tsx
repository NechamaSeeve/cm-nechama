import HeaderSection from "./Header";
import { HeaderSectionProps } from "./Header";
import { Header } from "../../../.storyblok/types/288756509572394/storyblok-components";
import { BlokComponent } from "../../../types/sb-types";
import mapImage from "@/components/mapImage";
import mapNavLinkHeader from "@/components/mapNavLinkHeader";

const SbHeaderSection = ({ blok, isMapper }: BlokComponent<Header> & { isMapper?: boolean }) => {
  const { logoImage, navLinks, rightNavLinks, ...restOfProps } = blok;

  const buttonLink = rightNavLinks?.[0];

  const mappedProps: HeaderSectionProps = {
    ...restOfProps,
    logoImage: mapImage(logoImage),
    navLinks: navLinks.map(mapNavLinkHeader),
    button: buttonLink && {
      ...mapNavLinkHeader(buttonLink),
      color: "secondary",
      variant: "contained"
    }
  };
  if (isMapper) return mappedProps;

  return <HeaderSection {...mappedProps} />;
};

export default SbHeaderSection;
