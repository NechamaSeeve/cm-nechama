import HomePageData from '../data/homePageData';
import { mapHero } from '@/sections/Hero/mapper';
import { mapBoostPerformance } from '@/sections/BoostPerformance/mapper';
import { mapBuildingBlocks } from '@/sections/BuildingBlocks/mapper';
import { mapThreeEasySteps } from '@/sections/ThreeEasySteps/mapper';
import { mapCallToAction } from '@/sections/CallToAction/mapper';

const HomePage = () => {
  return (
    <main className="bg-tertiary  overflow-x-hidden">
      {mapHero(HomePageData.hero)}
      {mapBoostPerformance(HomePageData.boostPerformance)}
      {mapBuildingBlocks(HomePageData.buildingBlocks)}
      {mapThreeEasySteps(HomePageData.threeEasySteps)}
      {mapCallToAction(HomePageData.callToAction)}
    </main>
  );
};

export default HomePage;
