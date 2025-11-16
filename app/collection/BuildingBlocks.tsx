import SmartCampaigns from 'icons/smart campaigns.svg';
import Section from '../components/Section';
import FullFunnel from 'icons/ full funnel.svg';

import IntegratedLearning from 'icons/ integrated learnings.svg';
import SmartData from 'icons/ smart data.svg';
import Collaborative from 'icons/Property 1=ICO collaborative.svg';

import CompaignGovernance from 'icons/Property 1=ICO campaign governance.svg';
import Card from '../components/Card';

const content = {
  titleFirstDesktop: 'The',
  titleMiddleDesktop: 'Building Blocks',
  titleEndDesktop: 'of CampaignMeister',

  titleFirstMobile: 'Why',
  titleMiddleMobile: 'use',
  titleEndMobile: 'CampaignMeister ?',
  cards: [
    {
      icon: <SmartCampaigns />,
      title: 'Smart Campaigns',
      description:
        'Easily set up structured campaigns with clear goals and objectives. Ensure flawless measurement of all campaign tactics using our automated UTM tags.',
    },
    {
      icon: <FullFunnel />,
      title: 'Full Funnel Optimization',
      description:
        'Manage all your campaigns across all channels, brands and countries while spanning the full customer journey.',
    },
    {
      icon: <IntegratedLearning />,
      title: 'Integrated Learnings',
      description:
        'We create smart insights by combining campaign attribution, marketing mix modeling and validated experiments to improve your campaign optimisation with over 25%.',
    },
    {
      icon: <SmartData />,
      title: 'Smart Data Management',
      description:
        'Ensure proper naming conventions across all campaigns, maintain clear definitions of dimensions and metrics and keep track of all changes: what, when and by whom.',
    },
    {
      icon: <Collaborative />,
      title: 'Collaborative Approach',
      description:
        'We monitor all datasources on matters such as data freshness and schema changes. Our anomaly detection algorithms will warn you ahead of any unexpected trend change.',
    },
    {
      icon: <CompaignGovernance />,
      title: 'Campaign Governance',
      description:
        'Collaborate with all your agencies across all campaigns, brands and countries. Create campaigns together, share files, chat in real time replacing hundreds Excel sheets.',
    },
  ],
};

const BuildingBlocks = () => {
  return (
    <Section>
      <Card variant="heading">
        <h1 className="hidden md:block  text-heading mx-auto">
          {content.titleFirstDesktop}{' '}
          <span className="text-primary">{content.titleMiddleDesktop}</span>{' '}
          {content.titleEndDesktop}
        </h1>

        <h1 className="block md:hidden text-heading mx-auto">
          {content.titleFirstMobile}{' '}
          <span className="text-primary">{content.titleMiddleMobile}</span> {content.titleEndMobile}
        </h1>
      </Card>

      <Card
        variant="section"
        className="grid grid-cols-1 md:grid-cols-2 h-auto gap-x-30 gap-y-20 md:px-[60px] md:py-20"
      >
        {content.cards.map((item, i) => (
          <div key={i} className="flex flex-row items-start gap-5">
            <div className="shrink-0">{item.icon}</div>

            <div className="flex flex-col gap-6">
              <h2 className="font-semi-bold text-primary">{item.title}</h2>

              <h2 className="text-description">{item.description}</h2>
            </div>
          </div>
        ))}
      </Card>
    </Section>
  );
};
export default BuildingBlocks;
