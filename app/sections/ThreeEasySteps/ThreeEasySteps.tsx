import React from 'react';
import StepCard from '../../components/StepCard';
import Card from '../../components/Card';
import Section from '../../components/Section';
export interface ThreeEasyStepsItem {
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
}
export interface ThreeEasyStepsData {
  title: string;
  titleHighlight: string;
  steps: ThreeEasyStepsItem[];
}

const ThreeEasySteps = ({ ...props }: ThreeEasyStepsData) => {
  return (
    <Section>
      <Card variant="heading">
        <h1 className="text-heading mx-auto">
          {props.title} <span className="text-primary"> {props.titleHighlight}</span>
        </h1>
      </Card>

      <div className="max-w-[1440px] mx-auto  mb-10 md:mb-20 grid grid-cols-1 lg:grid-cols-3 gap-0.5 ">
        {props.steps.map((step, index) => (
          <StepCard key={index} {...step} />
        ))}
      </div>
    </Section>
  );
};

export default ThreeEasySteps;
