import React from 'react';
import Image from 'next/image';
import IconFlight from 'icons/ICON_MOBILE_Smart_Flight.svg';
import IconLearning from 'icons/ICON_MOBILE_Smart_Learning.svg';
import IconStart from 'icons/ICON_MOBILE_Smart_Start.svg';

const BoostPerformance = () => {
  return (
    <>
      <div className="w-full h-[198px] bg-secondary items-center opacity-100 pt-20 pr-10 pb-20 pl-10 rounded-t-lg flex gap-5 mx-auto mt-20 ">
        <h1 className="font-barlow font-medium text-[32px] leading-[100%] tracking-[0px] text-center text-white mx-auto">
          How to <span className="text-primary"> boost your performance</span> with flawless data
        </h1>
      </div>

      <div className="w-full bg-secondary opacity-100 pt-10 pb-10 flex flex-col gap-1 mx-auto mt-1">
        <p className="font-barlow font-normal text-[20px] leading-[140%] tracking-[0px] text-white ml-3 mx-auto max-w-3xl block sm:hidden">
          Optimizing campaigns is hard, especially across all your channels, brands and agencies.
          CampaignMeister ensures you and your team have all the insights to boost your campaign
          performance.
        </p>

        <p className="font-barlow font-normal text-[20px] leading-[140%] tracking-[0px] text-white  ml-3 lg:mx-auto max-w-3xl hidden sm:block">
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
      <div className="relative w-full bg-secondary opacity-100 pb-8 flex flex-col items-center gap-2 rounded-b-lg">
        <div className="hidden lg:flex flex-col items-start justify-between text-left mt-10 max-w-70 w-[25%] gap-5">
          <h2 className="font-barlow font-medium text-2xl leading-[140%] text-primary">
            Smart Start
          </h2>
          <h2 className="font-barlow font-normal text-base leading-[140%] text-white">
            Use all your historic data to predict your Campaign Success Probability so you can
            optimise on it upfront.
          </h2>
        </div>

        <div className="w-full flex justify-center items-center px-4 mt-2">
          <Image
            src="/Asset_diagramno-text-.png"
            alt="Boost Performance Image"
            width={551.35}
            height={551.35}
            className="
        w-full
        sm:max-w-134
        md:max-w-xl
        lg:max-w-164
        xl:max-w-176

        h-auto
        object-contain
      "
          />
        </div>

        <div className="hidden lg:flex justify-between items-start w-[85%] lg:-mt-30  mb-20">
          <div className="flex flex-col justify-between items-start max-w-70 w-[28%] gap-5 -mt-5.5 ">
            <h2 className="font-barlow font-medium text-2xl leading-[140%] text-primary text-left h-full ">
              Smart Learning
            </h2>
            <h2 className="font-barlow font-normal text-base leading-[140%] text-white text-left mt-auto">
              Gain advanced insights by combining campaign attribution, marketing mix modeling and
              learnings from validated experiments.
            </h2>
          </div>

          <div className="flex flex-col justify-between items-start max-w-70 w-[28%] text-left gap-5">
            <h2 className="font-barlow font-medium text-2xl leading-[140%] text-primary h-full">
              Smart Flight
            </h2>
            <h2 className="font-barlow font-normal text-base leading-[140%] text-white mt-auto">
              Compare campaign tactics across all channels in real-time and proceed with your
              winning tactics.
            </h2>
          </div>
        </div>

        <div className="block lg:hidden  w-full px-4">
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-5 px-5 py-4 rounded-lg flex-1">
              <IconStart />
              <h2 className="font-barlow font-medium text-xl text-primary ">Smart Start</h2>
              <p className="font-barlow font-normal text-base text-white ">
                Use all your historic data to predict your Campaign Success Probability so you can
                optimise on it upfront.
              </p>
            </div>

            <div className="flex flex-col gap-5 px-5 py-4 rounded-lg flex-1">
              <IconLearning />
              <h2 className="font-barlow font-medium text-xl text-primary ">Smart Learning</h2>
              <p className="font-barlow font-normal text-base text-white ">
                Gain advanced insights by combining campaign attribution, marketing mix modeling and
                learnings from validated experiments.
              </p>
            </div>

            <div className="flex flex-col gap-5 px-5 py-4 rounded-lg flex-1">
              <IconFlight />
              <h2 className="font-barlow font-medium text-xl text-primary ">Smart Flight</h2>
              <p className="font-barlow font-normal text-base text-white ">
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
