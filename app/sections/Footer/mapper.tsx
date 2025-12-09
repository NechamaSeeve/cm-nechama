import FooterSection, { NavSectionProps } from './Footer';
import { FooterSectionProps } from './Footer';
import { Footer } from '../../../.storyblok/types/288756509572394/storyblok-components';
import { mapImage } from '../../components/mapImage';
export interface SbFooterSectionProps {
  blok: Footer;
  component: 'footer_section';
  isMapper?: boolean;
}

const SbFooterSection = ({ blok, isMapper }: SbFooterSectionProps) => {
  interface StoryblokLink {
    name?: string;
    href?: { cached_url?: string };
  }

  const mapLinks = (links?: StoryblokLink[]) =>
    (links || []).map((link) => ({
      name: link.name || '',
      href: link.href?.cached_url || '#',
    }));
  interface StoryblokNavSection {
    label?: string;
    desktopLinks?: StoryblokLink[];
    mobileLinks?: StoryblokLink[];
    links?: StoryblokLink[];
  }

  const navLinks: NavSectionProps[] = ((blok.navLinks as StoryblokNavSection[]) || []).map(
    (section) => ({
      label: section.label || '',
      desktopLinks: mapLinks(section.desktopLinks),
      mobileLinks: mapLinks(section.mobileLinks),
      links: mapLinks(section.links),
    })
  );

  const mappedProps: FooterSectionProps = {
    branding: {
      logoImage: mapImage(blok.logoImage),

      description: {
        desktop: blok.brand_text_desktop || '',
        mobile: blok.brand_text_mobile || '',
      },
    },
    navLinks,
    copyright: {
      desktop: {
        text: blok.desktop_text || '',
        highlighted: blok.desktop_highlighted || '',
      },
      mobile: {
        text: blok.mobile_text || '',
        highlighted: blok.mobile_highlighted || '',
        end: blok.mobile_end || '',
      },
    },
  };
  console.log('mapped prps', mappedProps);
  //   if (isMapper) return mappedProps;
  return <FooterSection {...mappedProps} />;
};

export default SbFooterSection;
