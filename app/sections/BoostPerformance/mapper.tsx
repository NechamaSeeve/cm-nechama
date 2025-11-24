import BoostPerformanceSection from '.';
import { BoostPerformanceSectionProps } from './index';

export interface SbBoostPerformanceSectionProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  blok: any;
  component: 'boost_performance_section';
  isMapper?: boolean;
}

const SbBoostPerformanceSection = ({ blok, isMapper }: SbBoostPerformanceSectionProps) => {
  const { ...props } = blok;

  const mappedProps: BoostPerformanceSectionProps = {
    ...props,
  };
  if (isMapper) return mappedProps;

  return <BoostPerformanceSection {...mappedProps} />;
};

export default SbBoostPerformanceSection;
