import React from 'react';
import Card from './Card';

type StepCardProps = {
  step: React.ReactNode;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
};

const StepCard = ({ step, icon, title, subtitle, description }: StepCardProps) => {
  return (
    <Card
      variant="card"
      className="flex-1 flex flex-col items-start justify-start min-h-[290px] px-6 pt-6 pb-10 md:p-[60px] last:rounded-b-2xl lg:last:rounded-bl-none lg:first:rounded-bl-2xl lg:last:rounded-br-2xl"
    >
      <div className="mx-auto  flex items-center justify-center">{step}</div>

      <div className="flex flex-col gap-5 w-full ">
        {icon}
        <h2 className="font-Barlow font-medium text-2xl leading-[140%] text-primary">{title}</h2>
        <p className="text-base font-Barlow font-semibold leading-[140%] text-white">{subtitle}</p>
        <p className="font-Barlow text-base font-normal leading-[140%] text-white">{description}</p>
      </div>
    </Card>
  );
};
export default StepCard;
