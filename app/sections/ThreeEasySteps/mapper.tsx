import ThreeEasyStepsSection from '.';
import { ThreeEasyStepsSectionProps } from './index';
export interface SbThreeEasyStepsSectionProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  blok: any;
  component: 'three_easy_steps_section';
  isMapper?: boolean;
}

const SbThreeEasyStepsSection = ({ blok, isMapper }: SbThreeEasyStepsSectionProps) => {
  const { ...props } = blok;

  const mappedProps: ThreeEasyStepsSectionProps = {
    ...props,
  };
  if (isMapper) return mappedProps;

  return <ThreeEasyStepsSection {...mappedProps} />;
};

export default SbThreeEasyStepsSection;
