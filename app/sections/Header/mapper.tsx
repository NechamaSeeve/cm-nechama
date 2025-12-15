import HeaderSection from "./Header";
import { HeaderSectionProps } from "./Header";
import Header from "../../../.storyblok/types/288756509572394/storyblok-components";
import { BlokComponent } from "../../../types/sb-types";

const SbHeaderSection = ({ blok, isMapper }: BlokComponent<HeaderSectionProps> & { isMapper?: boolean }) => {
  const { logoImage, navLinks, buttonText, ...restOfProps } = blok;
  console.log("blok in mapper:", blok);

  const mappedProps: HeaderSectionProps = {
    ...restOfProps,
    logoImage: logoImage,
    navLinks: navLinks,
    button: {
      name: buttonText,
      href: "/login",
      variant: "contained",
      color: "secondary"
    }
  };
  if (isMapper) return mappedProps;

  return <HeaderSection {...mappedProps} />;
};

export default SbHeaderSection;
