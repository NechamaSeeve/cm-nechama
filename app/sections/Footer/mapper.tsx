import { BlokComponent } from "../../../types/sb-types";
import FooterSection from "./Footer";
import { FooterSectionProps } from "./Footer";
import { Footer } from "../../../.storyblok/types/288756509572394/storyblok-components";
import mapImage from "@/components/mapImage";
import { mapNavSection } from "@/components/mapNavSection";

const SbFooterSection = ({ blok, isMapper }: BlokComponent<Footer> & { isMapper?: boolean }) => {
  const {
    logoImage,
    brand_text_desktop,
    brand_text_mobile,
    copyright,
    copyrightMobile,

    navLinks,
    ...restOfProps
  } = blok;

  const mappedProps: FooterSectionProps = {
    ...restOfProps,
    branding: {
      logoImage: mapImage(logoImage),
      description: {
        desktop: brand_text_desktop,
        mobile: brand_text_mobile
      }
    },

    copyright: copyright,
    copyrightMobile: copyrightMobile,

    navLinks: (navLinks ?? []).map(mapNavSection)
  };

  if (isMapper) return mappedProps;

  return <FooterSection {...mappedProps} />;
};

export default SbFooterSection;
