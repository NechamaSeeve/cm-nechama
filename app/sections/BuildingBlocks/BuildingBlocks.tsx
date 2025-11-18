import SmartCampaigns from 'icons/smart campaigns.svg';
import Section from '../../components/Section';
import FullFunnel from 'icons/ full-funnel.svg';
import IntegratedLearning from 'icons/ integrated-learnings.svg';
import SmartData from 'icons/ smart-data.svg';
import Collaborative from 'icons/collaborative.svg';
import CompaignGovernance from 'icons/campaign-governance.svg';
import Card from '../../components/Card';
import { BuildingBlocksData } from '@/types/mainSections';

const BuildingBlocks = ({ ...props }: BuildingBlocksData) => {
  return (
    <Section>
      <Card variant="heading">
        <h1 className="hidden md:block  text-heading mx-auto">
          {props.titleDesktop.first}{' '}
          <span className="text-primary">{props.titleDesktop.middle}</span> {props.titleDesktop.end}
        </h1>

        <h1 className="block md:hidden text-heading mx-auto">
          {props.titleMobile.first} <span className="text-primary">{props.titleMobile.middle}</span>{' '}
          {props.titleMobile.end}
        </h1>
      </Card>

      <Card
        variant="section"
        className="grid grid-cols-1 md:grid-cols-2 h-auto gap-x-30 gap-y-20 md:px-[60px] md:py-20"
      >
        {props.cards.map((item, i) => (
          <div key={i} className="flex flex-row items-start gap-5">
            <div className="shrink-0">{props.cards[i].icon}</div>

            <div className="flex flex-col gap-6">
              <h2 className="font-semi-bold text-primary">{props.cards[i].title}</h2>

              <h2 className="text-description">{props.cards[i].description}</h2>
            </div>
          </div>
        ))}
      </Card>
    </Section>
  );
};
export default BuildingBlocks;
