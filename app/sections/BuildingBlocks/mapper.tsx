import BuildingBlocksSection from '.';
import { BuildingBlocksSectionProps } from './index';
import { BuildingBlock } from '../../../.storyblok/types/288756509572394/storyblok-components';
export interface SbBuildingBlocksSectionProps {
  blok: BuildingBlock;
  component: 'buildingBlocks';
  isMapper?: boolean;
}

const SbBuildingBlocksSection = ({ blok, isMapper }: SbBuildingBlocksSectionProps) => {
  const mappedProps: BuildingBlocksSectionProps = {
    titleDesktop: {
      first: blok.titleDesktop_first || '',
      middle: blok.titleDesktop_middle || '',
      end: blok.titleDesktop_end || '',
    },
    titleMobile: {
      first: blok.titleMobile_first || '',
      middle: blok.titleMobile_middle || '',
      end: blok.titleMobile_end || '',
    },

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    cards: (blok.buildBlockCard || []).map((cardblok: any) => ({
      title: cardblok.title || '',
      description: cardblok.description || '',
      icon: {
        src: cardblok.image?.filename || '',
        alt: cardblok.image?.alt || '',
        width: cardblok.image?.width || 89,
        height: cardblok.image?.height || 80,
      },
    })),
  };
  if (isMapper) return mappedProps;

  return <BuildingBlocksSection {...mappedProps} />;
};

export default SbBuildingBlocksSection;
