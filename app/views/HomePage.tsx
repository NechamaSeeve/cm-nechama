import { HomePageProps } from '../data/homePageData';
import { MappedHero } from '@/sections/Hero/mapper';
import { MappedBoostPerformance } from '@/sections/BoostPerformance/mapper';
import { MappedBuildingBlocks } from '@/sections/BuildingBlocks/mapper';
import { MappedThreeEasySteps } from '@/sections/ThreeEasySteps/mapper';
import { MappedCallToAction } from '@/sections/CallToAction/mapper';

const HomePage = (props: HomePageProps) => {
  const {
    hero,
    boostPerformance,
    buildingBlocks,
    threeEasySteps,
    callToAction,
    joinWaitingListForm,
    ThankYouModal,
  } = props.homePageData;

  return (
    <main className="bg-tertiary  overflow-x-hidden">
      {MappedHero({ ...hero, joinForm: joinWaitingListForm, model: ThankYouModal })}
      {MappedBoostPerformance(boostPerformance)}
      {MappedBuildingBlocks(buildingBlocks)}
      {MappedThreeEasySteps(threeEasySteps)}
      {MappedCallToAction({ ...callToAction, joinForm: joinWaitingListForm, model: ThankYouModal })}
    </main>
  );
};

export default HomePage;
