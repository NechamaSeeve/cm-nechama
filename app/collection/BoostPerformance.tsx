import React from 'react';
import Image from 'next/image';
import IconFlight from 'icons/ICON_MOBILE_Smart_Flight.svg';
import IconLearning from 'icons/ICON_MOBILE_Smart_Learning.svg';
import IconStart from 'icons/ICON_MOBILE_Smart_Start.svg';

const BoostPerformance = () => {
  return (
    <>
      <div className="w-full max-w-[1440px]  bg-secondary items-center opacity-100 py-10 px-10 md:py-20 md:px-10   rounded-t-lg flex gap-5 mx-auto mt-10 md:mt-20 ">
        <h1 className="font-Barlow font-medium text-[32px] leading-[100%] tracking-[0px] text-center text-white mx-auto">
          How to <span className="text-primary"> boost your performance</span> with flawless data
        </h1>
      </div>

      <div className="w-full max-w-[1440px] bg-secondary opacity-100 pt-10 pb-10 flex flex-col gap-1 mx-auto mt-1">
        <p className="font-Barlow font-normal text-xl leading-[140%] tracking-[0px] text-white px-5 mx-auto max-w-3xl block sm:hidden">
          Optimizing campaigns is hard, especially across all your channels, brands and agencies.
          CampaignMeister ensures you and your team have all the insights to boost your campaign
          performance.
        </p>

        <p className="font-Barlow font-normal text-xl leading-[140%] tracking-[0px] text-white  ml-3 lg:mx-auto max-w-3xl hidden sm:block">
          Optimizing campaigns is hard, especially across all your channels, brands and agencies.
          Campaign-Meister ensures you and your team have all the insights to boost your campaign
          performance.
          <br />
          <br />
          Optimizing campaigns is hard, especially across all your channels, brands and agencies.
          Campaign-Meister ensures you and your team have all the insights to boost your campaign
          performance. Optimizing campaigns is hard, especially across all your channels, brands and
          agencies.
        </p>
      </div>
      <div className="relative max-w-[1440px] mx-auto w-full bg-secondary opacity-100 gap-5 lg:pt-10 flex flex-col items-center rounded-b-lg">
        <div className="hidden lg:flex flex-col items-start justify-between text-left max-w-70 w-[25%] gap-5">
          <h2 className="font-Barlow font-medium text-2xl leading-[140%] text-primary">
            Smart Start
          </h2>
          <h2 className="font-Barlow font-normal text-base leading-[140%] text-white">
            Use all your historic data to predict your Campaign Success Probability so you can
            optimise on it upfront.
          </h2>
        </div>

        <div className="w-full flex justify-center items-center  ">
          <Image
            src="/Asset_diagramno-text-.png"
            alt="Boost Performance Image"
            width={702.35}
            height={571.35}
          />
        </div>

        <div className="hidden lg:flex justify-between items-start w-[85%] lg:-mt-24 xl:-mt-30 mb-20 gap-10">
          <div className="flex flex-col justify-between items-start max-w-[320px] w-[30%] gap-5">
            <h2 className="font-Barlow font-medium text-2xl leading-[140%] text-primary text-left  ">
              Smart Learning
            </h2>
            <h2 className="font-Barlow font-normal text-base leading-[140%] text-white text-left ">
              Gain advanced insights by combining campaign attribution, marketing mix modeling and
              learnings from validated experiments.
            </h2>
          </div>

          <div className="flex flex-col justify-between items-start max-w-70 w-[28%] text-left gap-5">
            <h2 className="font-Barlow font-medium text-2xl leading-[140%] text-primary h-full">
              Smart Flight
            </h2>
            <h2 className="font-Barlow font-normal text-base leading-[140%] text-white mt-auto">
              Compare campaign tactics across all channels in real-time and proceed with your
              winning tactics.
            </h2>
          </div>
        </div>

        <div className="block lg:hidden pb-10 w-full pt-5 px-4">
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-5  rounded-lg flex-1">
              <IconStart />
              <h2 className="font-Barlow font-medium text-2xl text-primary ">Smart Start</h2>
              <p className="font-Barlow font-normal text-base text-white ">
                Use all your historic data to predict your Campaign Success Probability so you can
                optimise on it upfront.
              </p>
            </div>

            <div className="flex flex-col gap-5 rounded-lg flex-1">
              <IconLearning />
              <h2 className="font-Barlow font-medium text-2xl text-primary ">Smart Learning</h2>
              <p className="font-Barlow font-normal text-base text-white ">
                Gain advanced insights by combining campaign attribution, marketing mix modeling and
                learnings from validated experiments.
              </p>
            </div>

            <div className="flex flex-col gap-5 rounded-lg flex-1">
              <IconFlight />
              <h2 className="font-Barlow font-medium text-2xl text-primary ">Smart Flight</h2>
              <p className="font-Barlow font-normal text-base text-white ">
                Compare campaign tactics across all channels in real-time and proceed with your
                winning tactics.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BoostPerformance;
