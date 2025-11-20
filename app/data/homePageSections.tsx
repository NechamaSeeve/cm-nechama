import { MappedHero } from '@/sections/Hero/mapper';
import { MappedBoostPerformance } from '@/sections/BoostPerformance/mapper';
import { MappedBuildingBlocks } from '@/sections/BuildingBlocks/mapper';
import { MappedThreeEasySteps } from '@/sections/ThreeEasySteps/mapper';
import { MappedCallToAction } from '@/sections/CallToAction/mapper';
import { HomePageProps } from './homePageData';

export const Section = ({ section }: { section: { mapper: React.ElementType; data: object } }) => {
  const Mapper = section.mapper;
  return <Mapper {...section.data} />;
};

export const sections = (props: HomePageProps) => {
  const {
    hero,
    boostPerformance,
    buildingBlocks,
    threeEasySteps,
    callToAction,
    joinWaitingListForm,
    ThankYouModal,
  } = props.homePageData;

  return [
    { mapper: MappedHero, data: { ...hero, joinForm: joinWaitingListForm, model: ThankYouModal } },
    { mapper: MappedBoostPerformance, data: boostPerformance },
    { mapper: MappedBuildingBlocks, data: buildingBlocks },
    { mapper: MappedThreeEasySteps, data: threeEasySteps },
    {
      mapper: MappedCallToAction,
      data: { ...callToAction, joinForm: joinWaitingListForm, model: ThankYouModal },
    },
  ];
};
