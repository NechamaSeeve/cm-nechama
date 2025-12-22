"use client";
import Image, { ImageProps } from "next/image";
import Section from "../../components/Section";
import JoinWaitingListForm from "../../collection/forms/JoinWaitingListForm";
import { JoinWaitingListFormProps } from "@/collection/forms/JoinWaitingListForm";
import { RichText } from "@/components/RichText";
import type { StoryblokRichtext } from "../../../.storyblok/types/storyblok";
import { withVisualEditor } from "@/storyblok/withVisualEditor";

export interface HeroSectionProps {
  heading: StoryblokRichtext;
  description: string;
  image: ImageProps;
  joinWaitingListForm: JoinWaitingListFormProps;
}

const HeroSection = withVisualEditor(
  ({ heading, description, image, joinWaitingListForm, ...props }: HeroSectionProps) => {
    return (
      <Section {...props}>
        <div className='bg-tertiary relative mx-auto flex max-w-[1440px] flex-col justify-between gap-6 lg:flex-row lg:pt-[30px]'>
          <div className='z-10 flex w-full flex-1 flex-col gap-10 opacity-100 lg:w-auto lg:max-w-[501px]'>
            <div className='text-heading text-left'>
              <RichText content={heading} />
            </div>
            <p className='font-xl whitespace-pre-line'>{description}</p>

            <div className='flex justify-center'>
              <JoinWaitingListForm {...joinWaitingListForm} />
            </div>
          </div>

          <div className='relative order-first flex flex-1 items-center justify-center opacity-100 lg:order-last'>
            <div
              className='pointer-events-none absolute top-full z-0 h-[120%] w-[120%] lg:top-[85%] lg:h-[60%] lg:w-full'
              style={{
                left: "50%",
                transform: "translate(-50%, -50%) rotate(-1deg)",
                background: "radial-gradient(50% 50% at 50% 50%, rgba(31,63,112,0.8) 0%, rgba(28,47,76,0) 100%)"
              }}
            />

            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              className='relative z-10 h-auto w-full max-w-[740px]'
              priority
            />
          </div>
        </div>
      </Section>
    );
  }
);

export default HeroSection;
