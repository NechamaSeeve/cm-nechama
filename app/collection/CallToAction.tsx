import JoinWaitingListForm from './JoinWaitingListForm';
import Image from 'next/image';

const CallToAction = () => {
  return (
    <section className="w-full relative flex flex-col justify-center items-center gap-10 opacity-100  pb-20 ">
      <Image
        src="/Data.png"
        alt="Data Background"
        width={88.47}
        height={373.24}
        className="object-contain absolute -top-35 z-0"
      />

      <h1 className="font-Barlow font-medium text-primary text-[32px] text-center leading-[100%] tracking-[0px] z-10 ">
        Start <span className="text-white">optimising</span> now
      </h1>

      <JoinWaitingListForm />
    </section>
  );
};

export default CallToAction;
