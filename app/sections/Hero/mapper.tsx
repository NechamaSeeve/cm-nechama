import { HeroSectionProps } from '.';
import HeroSection from '.';

export interface SbHeroSectionProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  blok: any;
  component: 'hero_section';
  isMapper?: boolean;
}

const SbHeroSection = ({ blok, isMapper }: SbHeroSectionProps) => {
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
        first: 'Join',
        second: 'waiting list for access',
      },
      placeholder: {
        email: 'Enter email',
      },
      button: {
        text: 'Join',
      },
      checkboxes: {
        labels: {
          firstLabel: 'I agree to the ',
          secondLabel: ' Terms & Conditions ',
          thirdLabel: ' and the ',
          fourthLabel: ' Privacy Policy',
          fifthLabel: 'I want to subscribe to the newsletter',
        },
      },
    },
    thankYouModal: {
      heading: {
        text: 'Thank you',
        textSecondary: 'for joining ',
      },
    },
  };

  if (isMapper) return mappedProps;

  return <HeroSection {...mappedProps} />;
};

export default SbHeroSection;
