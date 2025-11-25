import { HeroSectionProps } from '.';
import HeroSection from '.';
export interface SbHeroSectionProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  blok: any;
  component: 'hero_section';
  isMapper?: boolean;
}

const SbHeroSection = ({ blok, isMapper }: SbHeroSectionProps) => {
  const { ...props } = blok;

  const mappedProps: HeroSectionProps = {
    ...props,
  };
  if (isMapper) return mappedProps;

  return <HeroSection {...mappedProps} />;
};

export default SbHeroSection;
