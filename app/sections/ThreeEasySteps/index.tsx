import React from 'react';
import StepCard from '../../components/StepCard';
import Card from '../../components/Card';
import { ImageProps } from 'next/image';
import Section from '../../components/Section';

export interface ThreeEasyStepsItemProps {
  image: ImageProps;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
}
export interface ThreeEasyStepsSectionProps {
  title: string;
  titleHighlight: string;
  steps: ThreeEasyStepsItemProps[];
}

const ThreeEasyStepsSection = ({ title, steps, titleHighlight }: ThreeEasyStepsSectionProps) => {
  return (
    <Section>
      <Card variant="heading">
        <h1 className="text-heading mx-auto">
          {title} <span className="text-primary"> {titleHighlight}</span>
        </h1>
      </Card>

      <div className="max-w-[1440px] mx-auto  mb-10 md:mb-20 grid grid-cols-1 lg:grid-cols-3 gap-0.5 ">
        {steps.map((step, index) => (
          <StepCard key={`step-${index}`} {...step} />
        ))}
      </div>
    </Section>
  );
};

export default ThreeEasyStepsSection;
