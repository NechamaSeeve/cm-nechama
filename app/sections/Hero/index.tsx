'use client';
import Image, { ImageProps } from 'next/image';
import Section from '../../components/Section';
import JoinWaitingListForm from '../../collection/forms/JoinWaitingListForm';
import ThankYouModal, { ThankYouModalProps } from '../../collection/models/ThankYouModal';
import { JoinWaitingListFormProps } from '@/collection/forms/JoinWaitingListForm';

export interface HeroSectionProps {
  heading: {
    primaryText: string;
    secondaryText: string;
  };
  description: string;
  isFormShown?: boolean;
  image: ImageProps;
  joinWaitingListForm: JoinWaitingListFormProps;
  thankYouModal: ThankYouModalProps;
}

const HeroSection = ({
  heading,
  description,
  isFormShown,
  image,
  joinWaitingListForm,
  thankYouModal,
}: HeroSectionProps) => {
  return (
    <Section>
      <div className="flex flex-col max-w-[1440px]  lg:pt-[30px] relative mx-auto lg:flex-row justify-between gap-6  bg-tertiary overflow-hidden">
        <div className="flex flex-1 flex-col w-full lg:max-w-[501px] gap-10 opacity-100 z-10  lg:w-auto ">
          <p className="text-heading text-left">
            <span className="text-primary">{heading.primaryText}</span> {heading.secondaryText}{' '}
          </p>
          <p className="font-xl whitespace-pre-line">{description}</p>

          <div className="flex justify-center">
            {isFormShown ? (
              <JoinWaitingListForm {...joinWaitingListForm} />
            ) : (
              <ThankYouModal {...thankYouModal} />
            )}
          </div>
        </div>

        <div className="relative flex-1 flex justify-center items-center opacity-100 order-first lg:order-last ">
          <div
            className="
      absolute z-0 pointer-events-none
      w-[120%]
      h-[120%] top-full
      lg:h-[60%] lg:top-[85%] lg:w-full
    "
            style={{
              left: '50%',
              transform: 'translate(-50%, -50%) rotate(-1deg)',
              background:
                'radial-gradient(50% 50% at 50% 50%, rgba(31,63,112,0.8) 0%, rgba(28,47,76,0) 100%)',
            }}
          />

          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className="w-full max-w-[740px] h-auto relative z-10 "
            priority
          />
        </div>
      </div>
    </Section>
  );
};

export default HeroSection;
