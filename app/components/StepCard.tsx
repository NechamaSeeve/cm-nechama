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
      className="flex-1 flex flex-col items-start justify-start min-h-[290px] px-5 pt-6 pb-10 md:p-[60px] last:rounded-b-2xl lg:last:rounded-bl-none lg:first:rounded-bl-2xl lg:last:rounded-br-2xl"
    >
      <div className="mx-auto  flex items-center justify-center">{step}</div>

      <div className="flex flex-col gap-5 w-full ">
        {icon}
        <h2 className="text-title">{title}</h2>
        <p className="font-semi-bold">{subtitle}</p>
        <p className="text-description">{description}</p>
      </div>
    </Card>
  );
};
export default StepCard;
