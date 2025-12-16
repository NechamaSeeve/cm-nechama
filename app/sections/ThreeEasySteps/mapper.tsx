import ThreeEasyStepsSection from ".";
import { ThreeEasyStepsSectionProps } from "./index";
import { ThreeEasySteps } from "../../../.storyblok/types/288756509572394/storyblok-components";
import { BlokComponent } from "../../../types/sb-types";

import mapThreeEasySteps from "@/components/mapThreeEasySteps";
export interface SbThreeEasyStepsSectionProps {
  blok: ThreeEasySteps;
  component: "three_easy_steps_section";
  isMapper?: boolean;
}

const SbThreeEasyStepsSection = ({ blok, isMapper }: BlokComponent<ThreeEasySteps> & { isMapper?: boolean }) => {
  const { title, steps, ...restOfProps } = blok;

  const mappedProps: ThreeEasyStepsSectionProps = {
    ...restOfProps,
    title: title,
    steps: steps.map(mapThreeEasySteps)
  };
  if (isMapper) return mappedProps;

  return <ThreeEasyStepsSection {...mappedProps} />;
};

export default SbThreeEasyStepsSection;
