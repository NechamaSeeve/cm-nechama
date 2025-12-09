import SbHeroSection from '@/sections/Hero/mapper';
import SbBoostPerformanceSection from '@/sections/BoostPerformance/mapper';
import SbBuildingBlocksSection from '@/sections/BuildingBlocks/mapper';
import SbThreeEasyStepsSection from '@/sections/ThreeEasySteps/mapper';
import SbCallToActionSection from '@/sections/CallToAction/mapper';
import Page from '@/components/Page';

const components = {
  page: Page,
  Hero: SbHeroSection,
  boostPerformance: SbBoostPerformanceSection,
  buildingBlock: SbBuildingBlocksSection,
  threeEasySteps: SbThreeEasyStepsSection,
  callToAction: SbCallToActionSection,
};
export default components;
