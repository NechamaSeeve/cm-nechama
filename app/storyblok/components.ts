import SbHeroSection from "@/sections/Hero/mapper";
import SbBoostPerformanceSection from "@/sections/BoostPerformance/mapper";
import SbBuildingBlocksSection from "@/sections/BuildingBlocks/mapper";
import SbThreeEasyStepsSection from "@/sections/ThreeEasySteps/mapper";
import SbCallToActionSection from "@/sections/CallToAction/mapper";
import Page from "@/components/Page";

const components = {
  page: Page,
  Hero: SbHeroSection,
  boostPerformance: SbBoostPerformanceSection,
  buildingBlock: SbBuildingBlocksSection,
  threeEasySteps: SbThreeEasyStepsSection,
  callToAction: SbCallToActionSection,

  // TODO: Implement
  thankYouModal_heading_text: () => null,
  joinWaitingListForm: () => null,
  footer: () => null,
  // Also header

  // TODO:Remove
  teaser: () => null,
  grid: () => null
};
export default components;
