import SmartCampaigns from 'icons/smart campaigns.svg';

import Independent from 'icons/independent.svg';
import IntegratedLearning from 'icons/integrated learning.svg';
import SmartData from 'icons/smart data.svg';
import Collaborative from 'icons/collaborative.svg';
import EasyToUse from 'icons/easy to use.svg';
const BuildingBlocks = () => {
  return (
    <>
      <div className="w-full  bg-secondary opacity-100 pt-20 pr-10 pb-20 pl-10 rounded-t-lg flex gap-5 mx-auto mt-20 ">
        <h1 className="font-barlow font-medium text-[32px] leading-[100%] tracking-[0px] text-center text-white mx-auto">
          The <span className="text-primary"> Building Blocks</span> of CampaignMeister
        </h1>
      </div>

      <div className="flex flex-col md:flex-row w-full bg-secondary h-auto   gap-10 md:gap-20 px-6 md:px-[60px] py-10  opacity-100 rounded-b-2xl mx-auto mt-1">
        <div className="flex flex-row w-full md:w-1/2 gap-6">
          <SmartCampaigns className=" shrink-0" />

          <div className="flex flex-col">
            <h2 className="font-[Barlow] font-semibold text-[16px] leading-[140%] text-primary mb-6">
              Smart Campaigns
            </h2>
            <h2 className="font-[Barlow] font-normal text-[14px] leading-[140%] text-white">
              Easily set up structured campaigns with clear goals and objectives. Ensure flawless
              measurement of all campaign tactics using our automated UTM tags.
            </h2>
          </div>
        </div>
      </div>
    </>
  );
};

export default BuildingBlocks;
