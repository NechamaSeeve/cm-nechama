import React from 'react';
import Image from 'next/image';

import Card from '@/components/Card';
import Section from '@/components/Section';
export interface BoostPerformanceCard {
  icon: React.ReactNode;
  title: string;
  description: string;
}
export interface BoostPerformanceData {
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
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

const BoostPerformance = ({ ...props }: BoostPerformanceData) => {
  const { cards, title, description, image } = props;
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
        <div className="hidden lg:flex flex-col items-start justify-between text-left max-w-70 w-[25%] gap-5">
          <h2 className="text-title">{cards[0].title}</h2>
          <h2 className="text-description">{cards[0].description}</h2>
        </div>

        <div className="w-full flex justify-center items-center  ">
          <Image src={image.src} alt={image.alt} width={image.width} height={image.height} />
        </div>

        <div className="hidden lg:flex justify-between items-start w-[85%] transform -translate-y-21  gap-10">
          <div className="flex flex-col justify-between items-start max-w-[320px] w-[30%] gap-5">
            <h2 className="text-title text-left  ">{cards[1].title}</h2>
            <h2 className="text-description text-left ">{cards[1].description}</h2>
          </div>

          <div className="flex flex-col justify-between items-start max-w-70 w-[28%] text-left gap-5">
            <h2 className="text-title h-full">{cards[2].title}</h2>
            <h2 className="text-description mt-auto">{cards[2].description}</h2>
          </div>
        </div>

        <div className="block lg:hidden  w-full ">
          <div className="flex flex-col gap-10">
            {props.cards.map((card, i) => (
              <div key={i} className="flex flex-col gap-5 flex-1">
                {card.icon}
                <h2 className="text-title">{card.title}</h2>
                <p className="text-description">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </Section>
  );
};

export default BoostPerformance;
