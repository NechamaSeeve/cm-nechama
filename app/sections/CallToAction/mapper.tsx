import CallToActionSection from '.';
import { CallToActionSectionProps } from './index';
import { CallToAction } from '../../../.storyblok/types/288756509572394/storyblok-components';
export interface SbCallToActionSectionProps {
  blok: CallToAction;
  component: 'call_to_action_section';
  isMapper?: boolean;
}

const SbCallToActionSection = ({ blok, isMapper }: SbCallToActionSectionProps) => {
  const mappedProps: CallToActionSectionProps = {
    title: {
      first: blok.title_first || '',
      second: blok.title_second || '',
      third: blok.title_third || '',
    },
    image: {
      src: blok.image?.filename || '',
      alt: blok.image?.alt || '',
      width: blok.image?.width || 88,
      height: blok.image?.height || 373,
    },
    isFormShown: true,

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

  return <CallToActionSection {...mappedProps} />;
};

export default SbCallToActionSection;
