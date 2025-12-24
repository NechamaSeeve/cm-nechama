import SbHeroSection from "@/sections/Hero/mapper";
import SbBoostPerformanceSection from "@/sections/BoostPerformance/mapper";
import SbBuildingBlocksSection from "@/sections/BuildingBlocks/mapper";
import SbThreeEasyStepsSection from "@/sections/ThreeEasySteps/mapper";
import SbCallToActionSection from "@/sections/CallToAction/mapper";
import Page from "@/components/Page";
import SbFooter from "@/sections/Footer/mapper";
import SbHeaderSection from "@/sections/Header/mapper";
import { mapJoinWaitingListForm } from "@/components/mapForm";
import { mapThankYouModal } from "@/components/mapModal";
import SbTermsAndPolicy from "@/components/SbTermsAndPolicy";

const components = {
  page: Page,
  header: SbHeaderSection,
  hero: SbHeroSection,
  boostPerformance: SbBoostPerformanceSection,
  buildingBlock: SbBuildingBlocksSection,
  threeEasySteps: SbThreeEasyStepsSection,
  callToAction: SbCallToActionSection,

  thankYouModal: mapThankYouModal,
  joinWaitingListForm: mapJoinWaitingListForm,

  footer: SbFooter,
  termsAndPolicy: SbTermsAndPolicy
};
export default components;
