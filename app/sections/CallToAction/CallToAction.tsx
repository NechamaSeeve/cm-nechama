import JoinWaitingListForm from '../../collection/JoinWaitingListForm';
import Image from 'next/image';
import Section from '../../components/Section';
import { callToActionData } from '@/types/mainSections';

const CallToAction = ({ ...props }: callToActionData) => {
  return (
    <Section>
      <div className="w-full relative flex flex-col justify-center items-center gap-10 opacity-100  pb-20 ">
        <Image
          src={props.image.src}
          alt={props.image.alt}
          width={props.image.width}
          height={props.image.height}
          className="object-contain absolute -top-35 z-0"
        />

        <h1 className="text-heading z-10 text-primary">
          {props.title.first} <span className="text-white">{props.title.second}</span>{' '}
          {props.title.third}
        </h1>

        {props.form && <JoinWaitingListForm />}
      </div>
    </Section>
  );
};

export default CallToAction;
