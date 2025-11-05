'use client';
import React, { useState } from 'react';
import Image from 'next/image';

import JoinWaitingListForm from './JoinWaitingListForm';
import ThankYouModal from './ThankYouModal';
import { FullscreenIcon } from 'lucide-react';

const Hero = () => {
  return (
    <div className="flex flex-col max-w-[1440px] relative mx-auto lg:flex-row justify-between gap-6  bg-tertiary ">
      <div className="flex flex-1 flex-col max-w-[501px] gap-10 opacity-100 z-10 ">
        <p className=" pr-[50px] md:pr-0 md:pt-10 font-Barlow text-[32px] font-medium text-white leading-none tracking-[0px]">
          <span className="text-primary">The ugly truth: Your campaign data are a mess.</span> By
          fixing it, you can improve your campaign performance with over 25%.
        </p>
        <p className="pr-15 md:pr-0 font-Barlow text-xl font-normal text-white leading-1.4 tracking-[0px]">
          Optimising campaigns is hard, especially if you lack trustworthy data. Unfortunately this
          is the case for more than 65% of the companies.
          <br />
          <br />
          Boost your performance by fixing your data across all channels, brands and agencies.
        </p>

        <JoinWaitingListForm />
      </div>

      <div className="relative flex-1 flex justify-end items-center opacity-100 order-first lg:order-last">
        <div
          className="absolute z-0 pointer-events-none"
          style={{
            width: '100%',
            height: '60%',
            top: '85%',
            left: '50%',
            transform: 'translate(-50%, -50%) rotate(-1deg)',
            background:
              'radial-gradient(50% 50% at 50% 50%, rgba(31,63,112,0.8) 0%, rgba(28,47,76,0) 100%)',
          }}
        ></div>
        <Image
          src="/HeroImage.png"
          alt="Hero Image"
          width={740}
          height={498}
          className="w-full max-w-[740px] h-auto relative z-10"
          priority
        />
      </div>
    </div>
  );
};

export default Hero;
