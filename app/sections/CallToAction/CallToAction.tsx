import JoinWaitingListForm from '@/collection/forms/JoinWaitingListForm';
import Image from 'next/image';
import Section from '../../components/Section';
import { JoinWaitingListFormProps } from '@/collection/forms/JoinWaitingListForm';
import ThankYouModal, { ThankYouModalProps } from '@/collection/models/ThankYouModal';

export interface callToActionData {
  title: {
    first: string;
    second: string;
    third: string;
  };
  form?: boolean;

  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  joinForm: JoinWaitingListFormProps;
  model: ThankYouModalProps;
}

const CallToAction = (props: callToActionData) => {
  const { title, form, joinForm, image, model } = props;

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

        {form ? <JoinWaitingListForm {...joinForm} /> : <ThankYouModal {...model} />}
      </div>
    </Section>
  );
};

export default CallToAction;
