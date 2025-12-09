import { BoostPerformanceCard } from '..';
import { BoostPerformanceCardItem as SbBoostPerformanceCardItemType } from '../../../../.storyblok/types/288756509572394/storyblok-components';
import BoostPerformanceCardItem from './CardItem';

export interface SbBoostPerformanceCardItemProps {
  blok: SbBoostPerformanceCardItemType;
  isMapper?: boolean;
}

const SbBoostPerformanceCardItem = ({ blok, isMapper }: SbBoostPerformanceCardItemProps) => {
  const mappedProps: BoostPerformanceCard = {
    title: blok.title || '',
    description: blok.description || '',
    image: {
      src: blok.image?.filename || '',
      alt: blok.image?.alt || '',
      width: blok.image?.width || 102,
      height: blok.image?.height || 102,
    },
  };
  if (isMapper) return mappedProps;

  return <BoostPerformanceCardItem {...mappedProps} />;
};

export default SbBoostPerformanceCardItem;
