import SbHeroSection from '@/sections/Hero/mapper';
import SbBoostPerformanceSection from '@/sections/BoostPerformance/mapper';
import SbBuildingBlocksSection from '@/sections/BuildingBlocks/mapper';
import SbThreeEasyStepsSection from '@/sections/ThreeEasySteps/mapper';
import SbCallToActionSection from '@/sections/CallToAction/mapper';
import { HomePageProps } from './homePageData';

export const Section = ({
  section,
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  section: { mapper: any; blok: object; isMapper?: boolean };
}) => {
  const Mapper = section.mapper;
  return <Mapper blok={{ ...section.blok }} isMapper={section.isMapper} />;
};

export const sections = ({
  homePageData: {
    hero,
    // boostPerformance,
    // buildingBlocks,
    // threeEasySteps,
    // callToAction,
    joinWaitingListForm,
    thankYouModal,
  },
}: HomePageProps) => {
  return [
    {
      mapper: SbHeroSection,
      blok: { ...hero, joinWaitingListForm, thankYouModal },
    },
    // { mapper: SbBoostPerformanceSection, blok: boostPerformance },
    // { mapper: SbBuildingBlocksSection, blok: buildingBlocks },
    // { mapper: SbThreeEasyStepsSection, blok: threeEasySteps },
    // {
    //   mapper: SbCallToActionSection,
    //   blok: { ...callToAction, joinWaitingListForm, thankYouModal },
    // },
  ];
};
