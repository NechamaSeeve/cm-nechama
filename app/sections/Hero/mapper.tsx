import { HeroSectionProps } from '.';
import HeroSection from '.';
import type { Hero } from '../../../.storyblok/types/288756509572394/storyblok-components';

export interface SbHeroSectionProps {
  blok: Hero;
  component: 'hero_section';
  isMapper?: boolean;
}

const SbHeroSection = ({ blok, isMapper }: SbHeroSectionProps) => {
  const formBlok = blok.joinWaitingListForm?.[0];
  console.log('joinWaitingListForm blok:', blok.joinWaitingListForm);

  const mappedProps: HeroSectionProps = {
    heading: {
      primaryText: blok.heading_primaryText || '',
      secondaryText: blok.heading_secondaryText || '',
    },
    description: blok.description || '',
    image: {
      src: blok.image?.filename || '/default-hero.png',
      alt: blok.image?.alt || 'Hero Image',
      width: 740,
      height: 498,
    },
    isFormShown: blok.isFormShown ?? true,

    joinWaitingListForm: {
      title: {
        first: String(formBlok?.title_first) || '',
        second: String(formBlok?.title_second) || '',
      },
      placeholder: {
        email: formBlok?.placeholder || '',
      },
      button: {
        text: formBlok?.button_text || '',
      },

      checkboxes: {
        labels: {
          firstLabel: formBlok?.first_label || '',
          secondLabel: formBlok?.second_label || '',
          thirdLabel: formBlok?.third_label || '',
          fourthLabel: formBlok?.fourth_label || '',
          fifthLabel: formBlok?.fifth_label || '',
        },
      },
    },
    thankYouModal: {
      heading: {
        text: blok.thankYouModal_heading_text || 'Thank you',
        textSecondary: blok.thankYouModal_heading_textSecondary || 'for joining ',
      },
    },
  };
  console.log('Mapped joinWaitingListForm:', mappedProps.joinWaitingListForm);

  if (isMapper) return mappedProps;

  return <HeroSection {...mappedProps} />;
};

export default SbHeroSection;
