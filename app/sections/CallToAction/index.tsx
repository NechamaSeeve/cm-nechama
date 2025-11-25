import JoinWaitingListForm from '@/collection/forms/JoinWaitingListForm';
import Image, { ImageProps } from 'next/image';
import Section from '../../components/Section';
import { JoinWaitingListFormProps } from '@/collection/forms/JoinWaitingListForm';
import ThankYouModal, { ThankYouModalProps } from '@/collection/models/ThankYouModal';

export interface CallToActionSectionProps {
  title: {
    first: string;
    second: string;
    third: string;
  };
  isFormShown?: boolean;

  image: ImageProps;
  joinWaitingListForm: JoinWaitingListFormProps;
  thankYouModal: ThankYouModalProps;
}

const CallToActionSection = ({
  title,
  isFormShown,
  joinWaitingListForm,
  image,
  thankYouModal,
}: CallToActionSectionProps) => {
  return (
    <Section>
      <div className="w-full relative flex flex-col justify-center items-center gap-10 opacity-100  pb-20 ">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className="object-contain absolute -top-35 z-0"
        />

        <h1 className="text-heading z-10 text-primary">
          {title.first} <span className="text-white">{title.second}</span> {title.third}
        </h1>

        {isFormShown ? (
          <JoinWaitingListForm {...joinWaitingListForm} />
        ) : (
          <ThankYouModal {...thankYouModal} />
        )}
      </div>
    </Section>
  );
};

export default CallToActionSection;
