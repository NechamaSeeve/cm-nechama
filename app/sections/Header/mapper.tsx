import HeaderSection from "./Header";
import { HeaderSectionProps } from "./Header";

import { BlokComponent } from "../../../types/sb-types";

const SbHeaderSection = ({ blok, isMapper }: BlokComponent<HeaderSectionProps> & { isMapper?: boolean }) => {
  const { logoImage, navLinks, ...restOfProps } = blok;

  const links = navLinks.slice(0, 3);
  const button = navLinks[3];

  const mappedProps: HeaderSectionProps = {
    ...restOfProps,
    logoImage,
    navLinks: links,
    button: {
      name: button.name,
      href: button.href,
      variant: "contained",
      color: "secondary"
    }
  };
  if (isMapper) return mappedProps;

  return <HeaderSection {...mappedProps} />;
};

export default SbHeaderSection;
