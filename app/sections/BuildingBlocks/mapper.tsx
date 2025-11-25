import BuildingBlocksSection from '.';
import { BuildingBlocksSectionProps } from './index';
export interface SbBuildingBlocksSectionProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  blok: any;
  component: 'building_blocks_section';
  isMapper?: boolean;
}

const SbBuildingBlocksSection = ({ blok, isMapper }: SbBuildingBlocksSectionProps) => {
  const { ...props } = blok;

  const mappedProps: BuildingBlocksSectionProps = {
    ...props,
  };
  if (isMapper) return mappedProps;

  return <BuildingBlocksSection {...mappedProps} />;
};

export default SbBuildingBlocksSection;
