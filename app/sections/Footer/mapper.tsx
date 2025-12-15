import { BlokComponent } from "../../../types/sb-types";
import FooterSection from "./Footer";
import { FooterSectionProps } from "./Footer";
import { Footer } from "../../../.storyblok/types/288756509572394/storyblok-components";
import mapImage from "@/components/mapImage";

const SbFooterSection = ({ blok, isMapper }: BlokComponent<Footer> & { isMapper?: boolean }) => {
  const {
    logoImage,
    brand_text_desktop,
    brand_text_mobile,
    desktop_highlighted,
    desktop_text,
    mobile_highlighted,
    mobile_text,
    mobile_end,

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

    copyright: {
      desktop: {
        text: desktop_text,
        highlighted: desktop_highlighted
      },
      mobile: {
        text: mobile_text,
        highlighted: mobile_highlighted,
        end: mobile_end
      }
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    navLinks: (navLinks ?? []).map((block: any) => ({
      label: block.label,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      desktopLinks: ((block.desktopLinks || []) as any[]).map(item => ({
        name: item.text || "",
        href: item.href || ""
      })),
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      mobileLinks: ((block.mobileLinks || []) as any[]).map(item => ({
        name: item.text || "",
        href: item.href || ""
      })),
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      links: ((block.links || []) as any[]).map(item => ({
        name: item.text || "",
        href: item.href || ""
      }))
    }))
  };

  if (isMapper) return mappedProps;

  return <FooterSection {...mappedProps} />;
};

export default SbFooterSection;
