import React from 'react';
import Image from 'next/image';
import IconFlight from 'icons/ICON_MOBILE_Smart_Flight.svg';
import IconLearning from 'icons/ICON_MOBILE_Smart_Learning.svg';
import IconStart from 'icons/ICON_MOBILE_Smart_Start.svg';
import Card from '../components/Card';
import Section from '../components/Section';

const content = {
  titlefront: 'How to',
  titleMiddle: 'boost your performance',
  titleEnd: 'with flawless data',
  descriptionMobile:
    'Optimizing campaigns is hard, especially across all your channels, brands and agencies. Campaign-Meister ensures you and your team have all the insights to boost your campaign performance.',
  descriptionDesktop: `Optimizing campaigns is hard, especially across all your channels, brands and agencies. Campaign-Meister ensures you and your team have all the insights to boost your campaign performance. \n \n Optimizing campaigns is hard, especially across all your channels, brands and agencies. Campaign-Meister ensures you and your team have all the insights to boost your campaign performance. Optimizing campaigns is hard, especially across all your channels, brands and agencies.`,
  cards: [
    {
      icon: <IconStart />,
      title: 'Smart Start',
      description:
        'Use all your historic data to predict your Campaign Success Probability so you can optimise on it upfront.',
    },
    {
      icon: <IconLearning />,
      title: 'Smart Learning',
      description:
        'Gain advanced insights by combining campaign attribution, marketing mix modeling and learnings from validated experiments.',
    },
    {
      icon: <IconFlight />,
      title: 'Smart Flight',
      description:
        'Compare campaign tactics across all channels in real-time and proceed with your best-performing strategies.',
    },
  ],
};

const BoostPerformance = () => {
  return (
    <Section>
      <Card variant="heading">
        <h1 className="text-heading">
          {content.titlefront} <span className="text-primary">{content.titleMiddle}</span>{' '}
          {content.titleEnd}
        </h1>
      </Card>

      <Card variant="section" className="rounded-none ">
        <div>
          <p className="font-xl mx-auto max-w-3xl block sm:hidden">{content.descriptionMobile}</p>

          <p className="font-xl px-5 mx-auto lg:px-0 max-w-3xl hidden sm:block whitespace-pre-line">
            {content.descriptionDesktop}
          </p>
        </div>
      </Card>

      <Card variant="section" className="relative flex flex-col  gap-5 items-center  ">
        <div className="hidden lg:flex flex-col items-start justify-between text-left max-w-70 w-[25%] gap-5">
          <h2 className="text-title">{content.cards[0].title}</h2>
          <h2 className="text-description">{content.cards[0].description}</h2>
        </div>

        <div className="w-full flex justify-center items-center  ">
          <Image
            src="/Asset_diagramno-text-.png"
            alt="Boost Performance Image"
            width={702.35}
            height={571.35}
          />
        </div>

        <div className="hidden lg:flex justify-between items-start w-[85%] transform -translate-y-21  gap-10">
          <div className="flex flex-col justify-between items-start max-w-[320px] w-[30%] gap-5">
            <h2 className="text-title text-left  ">{content.cards[1].title}</h2>
            <h2 className="text-description text-left ">{content.cards[1].description}</h2>
          </div>

          <div className="flex flex-col justify-between items-start max-w-70 w-[28%] text-left gap-5">
            <h2 className="text-title h-full">{content.cards[2].title}</h2>
            <h2 className="text-description mt-auto">{content.cards[2].description}</h2>
          </div>
        </div>

        <div className="block lg:hidden  w-full ">
          <div className="flex flex-col gap-10">
            {content.cards.map((card, i) => (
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
