import SmartCampaigns from 'icons/smart campaigns.svg';
import FullFunnel from 'icons/ full funnel.svg';

import IntegratedLearning from 'icons/ integrated learnings.svg';
import SmartData from 'icons/ smart data.svg';
import Collaborative from 'icons/Property 1=ICO collaborative.svg';

import CompaignGovernance from 'icons/Property 1=ICO campaign governance.svg';
const BuildingBlocks = () => {
  return (
    <>
      <div className="w-full max-w-[1440px] bg-secondary opacity-100 py-10 px-5 md:py-20 md:px-10 rounded-t-lg flex flex-col gap-5 mx-auto mt-10 md:mt-20">
        <h1 className="hidden md:block font-Barlow font-medium text-[32px]  leading-[100%] tracking-[0px] text-center text-white mx-auto">
          The <span className="text-primary">Building Blocks</span> of CampaignMeister
        </h1>

        <h1 className="block md:hidden font-Barlow font-medium text-[32px] leading-[100%] tracking-[0px] text-center text-white mx-auto">
          Why <span className="text-primary">use</span> CampaignMeister ?
        </h1>
      </div>

      <div className="flex flex-col max-w-[1440px] md:flex-row w-full bg-secondary h-auto  gap-20  px-6 md:px-[60px] py-10  opacity-100 rounded-b-2xl mx-auto mt-1">
        <div className="flex flex-wrap justify-between gap-y-20  ">
          <div className="flex flex-row items-start gap-5 w-full md:w-[560px] ">
            <SmartCampaigns className=" shrink-0" />

            <div className="flex flex-col gap-6">
              <h2 className="font-Barlow font-semibold text-base leading-[140%] text-primary ">
                Smart Campaigns
              </h2>
              <h2 className="font-Barlow font-normal text-base leading-[140%] text-white">
                Easily set up structured campaigns with clear goals and objectives. Ensure flawless
                measurement of all campaign tactics using our automated UTM tags.
              </h2>
            </div>
          </div>
          <div className="flex flex-row items-start gap-5 w-full md:w-[560px]  ">
            <FullFunnel className=" shrink-0" />

            <div className="flex flex-col gap-6">
              <h2 className="font-Barlow font-semibold text-base leading-[140%] text-primary">
                Full Funnel
              </h2>
              <h2 className="font-Barlow font-normal text-base leading-[140%] text-white">
                Manage all your campaigns across all channels, brands and countries while spanning
                the full customer journey.
              </h2>
            </div>
          </div>

          <div className="flex flex-row items-start gap-5 w-full md:w-[560px] ">
            <IntegratedLearning className=" shrink-0" />

            <div className="flex flex-col gap-6">
              <h2 className="font-Barlow font-semibold text-base leading-[140%] text-primary">
                Smart Insights
              </h2>
              <h2 className="font-Barlow font-normal text-base leading-[140%] text-white">
                We create smart insights by combining campaign attribution, marketing mix modeling
                and validated experiments to improve your campaign optimisation with over 25%.
              </h2>
            </div>
          </div>

          <div className="flex flex-row items-start gap-5 w-full md:w-[560px] ">
            <CompaignGovernance className=" shrink-0" />

            <div className="flex flex-col gap-6">
              <h2 className="font-Barlow font-semibold text-base leading-[140%] text-primary ">
                Campaign Governance
              </h2>
              <h2 className="font-Barlow font-normal text-base leading-[140%] text-white">
                Ensure proper naming conventions across all campaigns, maintain clear definitions of
                dimensions and metrics and keep track of all changes: what, when and by whom.
              </h2>
            </div>
          </div>

          <div className="flex flex-row items-start gap-5 w-full md:w-[560px] ">
            <SmartData className=" shrink-0" />

            <div className="flex flex-col gap-6">
              <h2 className="font-Barlow font-semibold text-base leading-[140%] text-primary ">
                Smart Data
              </h2>
              <h2 className="font-Barlow font-normal text-base leading-[140%] text-white">
                We monitor all datasources on matters such as data freshness and schema changes. Our
                anomaly detection algorithms will warn you ahead of any unexpected trend change.
              </h2>
            </div>
          </div>
          <div className="flex flex-row items-start gap-5 w-full md:w-[560px] ">
            <Collaborative className=" shrink-0" />

            <div className="flex flex-col gap-6">
              <h2 className="font-Barlow font-semibold text-base leading-[140%] text-primary">
                Work Together
              </h2>
              <h2 className="font-Barlow font-normal text-base leading-[140%] text-white">
                Collaborate with all your agencies across all campaigns, brands and countries.
                Create campaigns together, share files, chat in real time replacing hundreds Excel
                sheets.
              </h2>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BuildingBlocks;
