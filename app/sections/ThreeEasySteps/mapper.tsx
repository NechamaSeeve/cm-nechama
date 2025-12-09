import ThreeEasyStepsSection from '.';
import { ThreeEasyStepsSectionProps } from './index';
import { ThreeEasySteps } from '../../../.storyblok/types/288756509572394/storyblok-components';
export interface SbThreeEasyStepsSectionProps {
  blok: ThreeEasySteps;
  component: 'three_easy_steps_section';
  isMapper?: boolean;
}

const SbThreeEasyStepsSection = ({ blok, isMapper }: SbThreeEasyStepsSectionProps) => {
  const mappedProps: ThreeEasyStepsSectionProps = {
    title: blok.title || '',
    titleHighlight: blok.titleHighlight || '',

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    steps: (blok.steps || []).map((stepblok: any) => ({
      image: {
        src: stepblok.image?.filename || '',
        alt: stepblok.image?.alt || '',
        width: stepblok.image?.width || 191,
        height: stepblok.image?.height || 186,
      },
      icon: {
        src: stepblok.imageNumber?.filename || '',
        alt: stepblok.imageNumber?.alt || '',
        width: stepblok.imageNumber?.width || 40,
        height: stepblok.imageNumber?.height || 40,
      },
      title: stepblok.title || '',
      subtitle: stepblok.subtitle || '',
      description: stepblok.description || '',
    })),
  };
  if (isMapper) return mappedProps;

  return <ThreeEasyStepsSection {...mappedProps} />;
};

export default SbThreeEasyStepsSection;
