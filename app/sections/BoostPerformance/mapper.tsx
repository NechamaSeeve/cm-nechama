import BoostPerformanceSection, { BoostPerformanceCard } from '.';
import { BoostPerformanceSectionProps } from './index';
import { BoostPerformance } from '../../../.storyblok/types/288756509572394/storyblok-components';
import SbBoostPerformanceCardItem from './BoostPerformanceComponents/CardItemMapper';

export interface SbBoostPerformanceSectionProps {
  blok: BoostPerformance;
  component: 'boostPerformance';
  isMapper?: boolean;
}

const SbBoostPerformanceSection = ({ blok, isMapper }: SbBoostPerformanceSectionProps) => {
  const mappedProps: BoostPerformanceSectionProps = {
    title: {
      front: blok.title_front || '',
      middle: blok.title_middle || '',
      end: blok.title_end || '',
    },

    description: {
      mobile: blok.description_mobile || '',
      desktop: blok.description_desktop || '',
    },
    image: {
      src: blok.image?.filename || '',
      alt: blok.image?.alt || '',
      width: 704,
      height: 572,
    },
    cards: (blok.cards || [])
      .filter((cardblok) => cardblok.component === 'boostPerformanceCardItem')
      .map(
        (cardBlok) =>
          SbBoostPerformanceCardItem({ blok: cardBlok, isMapper: true }) as BoostPerformanceCard
      ),
  };
  if (isMapper) return mappedProps;

  return <BoostPerformanceSection {...mappedProps} />;
};

export default SbBoostPerformanceSection;
