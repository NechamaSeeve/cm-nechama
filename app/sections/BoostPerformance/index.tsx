import React from 'react';
import Image, { ImageProps } from 'next/image';
import Card from '@/components/Card';
import Section from '@/components/Section';

export interface BoostPerformanceCard {
  icon: React.ReactNode;
  title: string;
  description: string;
  isIconShown?: boolean;
}
export interface BoostPerformanceSectionProps {
  title: {
    front: string;
    middle: string;
    end: string;
  };
  description: {
    mobile: string;
    desktop: string;
  };
  cards: BoostPerformanceCard[];
  image: ImageProps;
}
const BoostPerformanceCardItem = ({
  icon,
  title,
  description,
  isIconShown,
}: BoostPerformanceCard) => (
  <div className="flex flex-col gap-5 flex-1">
    {isIconShown && icon}
    <h2 className="text-title">{title}</h2>
    <p className="text-description">{description}</p>
  </div>
);

const BoostPerformanceSection = ({
  cards,
  title,
  description,
  image,
}: BoostPerformanceSectionProps) => {
  const [topCard, ...bottomCards] = cards;
  const leftBottomCard = bottomCards[0];
  const rightBottomCard = bottomCards[1];

  return (
    <Section>
      <Card variant="heading">
        <h1 className="text-heading">
          {title.front} <span className="text-primary">{title.middle}</span> {title.end}
        </h1>
      </Card>

      <Card variant="section" className="rounded-none ">
        <div>
          <p className="font-xl mx-auto max-w-3xl block sm:hidden">{description.mobile}</p>

          <p className="font-xl px-5 mx-auto lg:px-0 max-w-3xl hidden sm:block whitespace-pre-line">
            {description.desktop}
          </p>
        </div>
      </Card>

      <Card variant="section" className="relative flex flex-col  gap-5 items-center  ">
        {topCard && (
          <div className="hidden lg:flex flex-col items-start justify-between text-left max-w-70 w-[25%] gap-5">
            <BoostPerformanceCardItem {...topCard} isIconShown={false} />
          </div>
        )}

        <div className="w-full flex justify-center items-center">
          <Image src={image.src} alt={image.alt} width={image.width} height={image.height} />
        </div>

        <div className="hidden lg:flex justify-between items-start w-[85%] transform -translate-y-21  gap-10">
          {leftBottomCard && (
            <div className="flex flex-col justify-between items-start max-w-[320px] w-[30%] gap-5">
              <BoostPerformanceCardItem {...leftBottomCard} isIconShown={false} />
            </div>
          )}

          {rightBottomCard && (
            <div className="flex flex-col justify-between items-start max-w-70 w-[28%] text-left gap-5">
              <BoostPerformanceCardItem {...rightBottomCard} isIconShown={false} />
            </div>
          )}
        </div>

        <div className="block lg:hidden  w-full ">
          <div className="flex flex-col gap-10">
            {cards.map((card, index) => (
              <BoostPerformanceCardItem key={`card-${index}`} isIconShown={true} {...card} />
            ))}
          </div>
        </div>
      </Card>
    </Section>
  );
};

export default BoostPerformanceSection;
