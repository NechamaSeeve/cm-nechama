"use client";
import JoinWaitingListForm from "@/collection/forms/JoinWaitingListForm";
import Image, { ImageProps } from "next/image";
import Section from "../../components/Section";
import { JoinWaitingListFormProps } from "@/collection/forms/JoinWaitingListForm";

import { RichText } from "@/components/RichText";
import type { StoryblokRichtext } from "../../../.storyblok/types/storyblok";
import { withVisualEditor } from "@/storyblok/withVisualEditor";

export interface CallToActionSectionProps {
  title: StoryblokRichtext;
  image: ImageProps;
  joinWaitingListForm: JoinWaitingListFormProps;
}

const CallToActionSection = withVisualEditor(
  ({ title, joinWaitingListForm, image, ...props }: CallToActionSectionProps) => {
    return (
      <Section {...props}>
        <div className='relative flex w-full flex-col items-center justify-center gap-10 pb-20 opacity-100'>
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className='absolute -top-35 z-0 object-contain'
          />

          <h1 className='text-heading text-primary z-10'>
            <RichText content={title} />
          </h1>

          <JoinWaitingListForm {...joinWaitingListForm} />
        </div>
      </Section>
    );
  }
);

export default CallToActionSection;
