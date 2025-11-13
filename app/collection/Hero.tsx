'use client';
import Image from 'next/image';
import Section from '../components/Section';

import JoinWaitingListForm from './JoinWaitingListForm';
import ThankYouModal from './ThankYouModal';

const Hero = () => {
  return (
    <section className="flex flex-col max-w-[1440px]  lg:pt-[30px] relative mx-auto lg:flex-row justify-between gap-6  bg-tertiary ">
      <div className="flex flex-1 flex-col w-full lg:max-w-[501px] gap-10 opacity-100 z-10  lg:w-auto ">
        <p className=" font-Barlow text-[32px] font-medium text-white leading-none tracking-[0px]">
          <span className="text-primary">The ugly truth: Your campaign data are a mess.</span> By
          fixing it, you can improve your campaign performance with over 25%.
        </p>
        <p className=" font-Barlow text-xl font-normal text-white leading-1.4 tracking-[0px]">
          Optimising campaigns is hard, especially if you lack trustworthy data. Unfortunately this
          is the case for more than 65% of the companies.
          <br />
          <br />
          Boost your performance by fixing your data across all channels, brands and agencies.
        </p>

        <div className="flex justify-center">
          <JoinWaitingListForm />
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
          src="/HeroImage.png"
          alt="Hero Image"
          width={740}
          height={498}
          className="w-full max-w-[740px] h-auto relative z-10 "
          priority
        />
      </div>
    </section>
  );
};

export default Hero;
