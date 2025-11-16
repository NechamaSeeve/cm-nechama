import JoinWaitingListForm from './JoinWaitingListForm';
import Image from 'next/image';
import Section from '../components/Section';

const CallToAction = () => {
  return (
    <Section>
      <div className="w-full relative flex flex-col justify-center items-center gap-10 opacity-100  pb-20 ">
        <Image
          src="/Data.png"
          alt="Data Background"
          width={88.47}
          height={373.24}
          className="object-contain absolute -top-35 z-0"
        />

        <h1 className="text-heading z-10 text-primary">
          Start <span className="text-white">optimising</span> now
        </h1>

        <JoinWaitingListForm />
      </div>
    </Section>
  );
};

export default CallToAction;
