import ThreeEasyStepsSection from ".";
import { ThreeEasyStepsSectionProps } from "./index";
import { ThreeEasySteps } from "../../../.storyblok/types/288756509572394/storyblok-components";
import { BlokComponent } from "../../../types/sb-types";
import mapImage from "@/components/mapImage";
export interface SbThreeEasyStepsSectionProps {
  blok: ThreeEasySteps;
  component: "three_easy_steps_section";
  isMapper?: boolean;
}

const SbThreeEasyStepsSection = ({ blok, isMapper }: BlokComponent<ThreeEasySteps> & { isMapper?: boolean }) => {
  const { title, titleHighlight, steps, ...restOfProps } = blok;

  const mappedProps: ThreeEasyStepsSectionProps = {
    ...restOfProps,
    title: title,
    titleHighlight: titleHighlight,

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    steps: (steps || []).map((stepblok: any) => ({
      image: mapImage(stepblok.image),
      icon: mapImage(stepblok.imageNumber),
      title: stepblok.title,
      subtitle: stepblok.subtitle,
      description: stepblok.description
    }))
  };
  if (isMapper) return mappedProps;

  return <ThreeEasyStepsSection {...mappedProps} />;
};

export default SbThreeEasyStepsSection;
