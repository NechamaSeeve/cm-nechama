import React from "react";
import StepCard from "../../components/StepCard";
import Card from "../../components/Card";
import { ImageProps } from "next/image";
import Section from "../../components/Section";
import { RichText } from "@/components/RichText";
import type { StoryblokRichtext } from "../../../.storyblok/types/storyblok";
import { withVisualEditor } from "@/storyblok/withVisualEditor";

export interface ThreeEasyStepsItemProps {
  image: ImageProps;
  icon: ImageProps;
  title: string;
  subtitle: string;
  description: string;
}
export interface ThreeEasyStepsSectionProps {
  title: StoryblokRichtext;
  steps: ThreeEasyStepsItemProps[];
}

const ThreeEasyStepsSection = withVisualEditor(({ title, steps, ...props }: ThreeEasyStepsSectionProps) => {
  return (
    <Section {...props}>
      <Card variant='heading'>
        <h1 className='text-heading mx-auto'>
          <RichText content={title} />
        </h1>
      </Card>

      <div className='mx-auto mb-10 grid max-w-[1440px] grid-cols-1 gap-0.5 md:mb-20 lg:grid-cols-3'>
        {steps.map((step, index) => (
          <StepCard key={`step-${index}`} {...step} />
        ))}
      </div>
    </Section>
  );
});

export default ThreeEasyStepsSection;
