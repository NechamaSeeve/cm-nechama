import React from "react";
import Image, { ImageProps } from "next/image";
import Card from "@/components/Card";
import Section from "@/components/Section";
import BoostPerformanceCardItem from "./BoostPerformanceComponents/CardItem";
import { RichText } from "@/components/RichText";
import type { StoryblokRichtext } from "../../../.storyblok/types/storyblok";
import { withVisualEditor } from "@/storyblok/withVisualEditor";

export interface BoostPerformanceCard {
  image?: ImageProps;
  title: string;
  description: string;
  isIconShown?: boolean;
}
export interface BoostPerformanceSectionProps {
  title: StoryblokRichtext;
  description: {
    mobile: string;
    desktop: string;
  };
  cards: BoostPerformanceCard[];
  image: ImageProps;
}

const BoostPerformanceSection = withVisualEditor(
  ({ cards, title, description, image, ...props }: BoostPerformanceSectionProps) => {
    const [topCard, ...bottomCards] = cards;
    const leftBottomCard = bottomCards[0];
    const rightBottomCard = bottomCards[1];

    return (
      <Section {...props}>
        <Card variant='heading'>
          <h1 className='text-heading'>
            <RichText content={title} />
          </h1>
        </Card>

        <Card variant='section' className='rounded-none'>
          <div>
            <p className='font-xl mx-auto block max-w-3xl sm:hidden'>{description.mobile}</p>

            <p className='font-xl mx-auto hidden max-w-3xl px-5 whitespace-pre-line sm:block lg:px-0'>
              {description.desktop}
            </p>
          </div>
        </Card>

        <Card variant='section' className='relative flex flex-col items-center gap-5'>
          {topCard && (
            <div className='hidden w-[25%] max-w-70 flex-col items-start justify-between gap-5 text-left lg:flex'>
              <BoostPerformanceCardItem {...topCard} isIconShown={false} />
            </div>
          )}

          <div className='flex w-full items-center justify-center'>
            <Image src={image.src} alt={image.alt} width={image.width} height={image.height} />
          </div>

          <div className='hidden w-[85%] -translate-y-21 transform items-start justify-between gap-10 lg:flex'>
            {leftBottomCard && (
              <div className='flex w-[30%] max-w-[320px] flex-col items-start justify-between gap-5'>
                <BoostPerformanceCardItem {...leftBottomCard} isIconShown={false} />
              </div>
            )}

            {rightBottomCard && (
              <div className='flex w-[28%] max-w-70 flex-col items-start justify-between gap-5 text-left'>
                <BoostPerformanceCardItem {...rightBottomCard} isIconShown={false} />
              </div>
            )}
          </div>

          <div className='block w-full lg:hidden'>
            <div className='flex flex-col gap-10'>
              {cards.map((card, index) => (
                <BoostPerformanceCardItem key={`card-${index}`} isIconShown={true} {...card} />
              ))}
            </div>
          </div>
        </Card>
      </Section>
    );
  }
);

export default BoostPerformanceSection;
