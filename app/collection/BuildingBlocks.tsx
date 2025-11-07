import SmartCampaigns from 'icons/smart campaigns.svg';
import FullFunnel from 'icons/ full funnel.svg';

import IntegratedLearning from 'icons/ integrated learnings.svg';
import SmartData from 'icons/ smart data.svg';
import Collaborative from 'icons/Property 1=ICO collaborative.svg';

import CompaignGovernance from 'icons/Property 1=ICO campaign governance.svg';
import Card from '../components/Card';
const BuildingBlocks = () => {
  return (
    <>
      <Card
        variant="heading"
        className="rounded-t-lg flex flex-col gap-5 mx-auto mt-10 md:mt-20 max-w-[1440px] w-full items-center"
      >
        <h1 className="hidden md:block font-Barlow font-medium text-[32px]  leading-[100%] tracking-[0px] text-center text-white mx-auto">
          The <span className="text-primary">Building Blocks</span> of CampaignMeister
        </h1>

        <h1 className="block md:hidden font-Barlow font-medium text-[32px] leading-[100%] tracking-[0px] text-center text-white mx-auto">
          Why <span className="text-primary">use</span> CampaignMeister ?
        </h1>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 max-w-[1440px] w-full bg-secondary h-auto gap-x-30 gap-y-20 px-5 pt-6 pb-10 md:px-[60px] md:py-20 opacity-100 rounded-b-2xl mx-auto mt-1">
        <div className="flex flex-row items-start gap-5">
          <SmartCampaigns className="shrink-0" />
          <div className="flex flex-col gap-6">
            <h2 className="font-Barlow font-semibold text-base leading-[140%] text-primary">
              Smart Campaigns
            </h2>
            <h2 className="font-Barlow font-normal text-base leading-[140%] text-white">
              Easily set up structured campaigns with clear goals and objectives. Ensure flawless
              measurement of all campaign tactics using our automated UTM tags.
            </h2>
          </div>
        </div>

        <div className="flex flex-row items-start gap-5">
          <FullFunnel className="shrink-0" />
          <div className="flex flex-col gap-6">
            <h2 className="font-Barlow font-semibold text-base leading-[140%] text-primary">
              Full Funnel
            </h2>
            <h2 className="font-Barlow font-normal text-base leading-[140%] text-white">
              Manage all your campaigns across all channels, brands and countries while spanning the
              full customer journey.
            </h2>
          </div>
        </div>

        <div className="flex flex-row items-start gap-5">
          <IntegratedLearning className="shrink-0" />
          <div className="flex flex-col gap-6">
            <h2 className="font-Barlow font-semibold text-base leading-[140%] text-primary">
              Smart Insights
            </h2>
            <h2 className="font-Barlow font-normal text-base leading-[140%] text-white">
              We create smart insights by combining campaign attribution, marketing mix modeling and
              validated experiments to improve your campaign optimisation with over 25%.
            </h2>
          </div>
        </div>

        <div className="flex flex-row items-start gap-5">
          <CompaignGovernance className="shrink-0" />
          <div className="flex flex-col gap-6">
            <h2 className="font-Barlow font-semibold text-base leading-[140%] text-primary">
              Campaign Governance
            </h2>
            <h2 className="font-Barlow font-normal text-base leading-[140%] text-white">
              Ensure proper naming conventions across all campaigns, maintain clear definitions of
              dimensions and metrics and keep track of all changes: what, when and by whom.
            </h2>
          </div>
        </div>

        <div className="flex flex-row items-start gap-5">
          <SmartData className="shrink-0" />
          <div className="flex flex-col gap-6">
            <h2 className="font-Barlow font-semibold text-base leading-[140%] text-primary">
              Smart Data
            </h2>
            <h2 className="font-Barlow font-normal text-base leading-[140%] text-white">
              We monitor all datasources on matters such as data freshness and schema changes. Our
              anomaly detection algorithms will warn you ahead of any unexpected trend change.
            </h2>
          </div>
        </div>

        <div className="flex flex-row items-start gap-5">
          <Collaborative className="shrink-0" />
          <div className="flex flex-col gap-6">
            <h2 className="font-Barlow font-semibold text-base leading-[140%] text-primary">
              Work Together
            </h2>
            <h2 className="font-Barlow font-normal text-base leading-[140%] text-white">
              Collaborate with all your agencies across all campaigns, brands and countries. Create
              campaigns together, share files, chat in real time replacing hundreds Excel sheets.
            </h2>
          </div>
        </div>
      </div>
    </>
  );
};

export default BuildingBlocks;
