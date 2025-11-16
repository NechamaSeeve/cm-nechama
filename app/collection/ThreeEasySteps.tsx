import Image from 'next/image';
import Icon1 from 'icons/StepNumber1.svg';
import Icon2 from 'icons/StepNumber2.svg';
import Icon3 from 'icons/StepNumber3.svg';
import StepCard from '../components/StepCard';
import Card from '../components/Card';
import Section from '../components/Section';
import { title } from 'process';

const stepsContent = {
  title: 'You can achieve this in just',
  titleHighlight: 'three easy steps',

  steps: [
    {
      step: (
        <Image
          src="/ILL Step1.png"
          alt="Step 1"
          width={194}
          height={191}
          className="w-[194px] h-[191px] object-contain"
        />
      ),
      icon: <Icon1 />,
      title: 'Organize',
      subtitle: 'Set up all your campaigns in one tool replacing hundreds of Excel Sheets',
      description:
        'Create Smart Campaigns with clear goals, objectives and tactics across all brands, channels and agencies. Import all historic campaigns and learn about your performance drivers immediately.',
    },
    {
      step: (
        <Image
          src="/ILL Step2.png"
          alt="Step 2"
          width={194}
          height={191}
          className="w-[194px] h-[191px] object-contain"
        />
      ),
      icon: <Icon2 />,
      title: 'Analyze',
      subtitle: 'Use validated data to see performance in customisable dashboards',
      description:
        'We combine all relevant data sources and ensure data quality through automated tests. Be informed upfront to any trend change through our automated anomaly detection.',
    },
    {
      step: (
        <Image
          src="/ILL step3.png"
          alt="Step 3"
          width={194}
          height={191}
          className="w-[194px] h-[191px] object-contain"
        />
      ),
      icon: <Icon3 />,
      title: 'Optimize',
      subtitle: 'Improve your campaign performance with 25% through Smart Insights',
      description:
        'Our Smart Insights Engine will combine historic campaign performance, marketing mix modeling and validated learnings to give you a clear holistic understanding in marketing performance and incrementality.',
    },
  ],
};
const ThreeEasySteps = () => {
  return (
    <Section>
      <Card variant="heading">
        <h1 className="text-heading mx-auto">
          {stepsContent.title} <span className="text-primary"> {stepsContent.titleHighlight}</span>
        </h1>
      </Card>

      <div className="max-w-[1440px] mx-auto  mb-10 md:mb-20 grid grid-cols-1 lg:grid-cols-3 gap-0.5 ">
        {stepsContent.steps.map((step, index) => (
          <StepCard key={index} {...step} />
        ))}
      </div>
    </Section>
  );
};

export default ThreeEasySteps;
