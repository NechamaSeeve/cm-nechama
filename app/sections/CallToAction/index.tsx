import JoinWaitingListForm from "@/collection/forms/JoinWaitingListForm";
import Image, { ImageProps } from "next/image";
import Section from "../../components/Section";
import { JoinWaitingListFormProps } from "@/collection/forms/JoinWaitingListForm";
import ThankYouModal, { ThankYouModalProps } from "@/collection/models/ThankYouModal";

export interface CallToActionSectionProps {
  title: {
    first: string;
    second: string;
    third: string;
  };
  isFormShown?: boolean;

  image: ImageProps;
  joinWaitingListForm?: JoinWaitingListFormProps;
  thankYouModal?: ThankYouModalProps;
}

const CallToActionSection = ({
  title,
  isFormShown = true,
  joinWaitingListForm,
  image,
  thankYouModal
}: CallToActionSectionProps) => {
  return (
    <Section>
      <div className='relative flex w-full flex-col items-center justify-center gap-10 pb-20 opacity-100'>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className='absolute -top-35 z-0 object-contain'
        />

        <h1 className='text-heading text-primary z-10'>
          {title.first} <span className='text-white'>{title.second}</span> {title.third}
        </h1>

        {isFormShown ? <JoinWaitingListForm {...joinWaitingListForm} /> : <ThankYouModal {...thankYouModal} />}
      </div>
    </Section>
  );
};

export default CallToActionSection;
