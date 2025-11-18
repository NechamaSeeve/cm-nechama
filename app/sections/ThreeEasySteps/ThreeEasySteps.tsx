import React from 'react';
import StepCard from '../../components/StepCard';
import Card from '../../components/Card';
import Section from '../../components/Section';
import { ThreeEasyStepsData } from '@/types/mainSections';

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
