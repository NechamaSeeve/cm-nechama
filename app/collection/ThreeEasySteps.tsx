import Step1 from 'icons/ILL Step1.svg';
import Step2 from 'icons/ILL Step2.svg';
import Step3 from 'icons/ILL step3.svg';
import Icon1 from 'icons/StepNumber1.svg';
import Icon2 from 'icons/StepNumber2.svg';
import Icon3 from 'icons/StepNumber3.svg';
import StepCard from '../components/StepCard';
import Card from '../components/Card';

const stepsContent = [
  {
    step: <Step1 />,
    icon: <Icon1 />,
    title: 'Organize',
    subtitle: 'Set up all your campaigns in one tool replacing hundreds of Excel Sheets',
    description:
      'Create Smart Campaigns with clear goals, objectives and tactics across all brands, channels and agencies. Import all historic campaigns and learn about your performance drivers immediately.',
  },
  {
    step: <Step2 className="h-[199px]" />,
    icon: <Icon2 />,
    title: 'Analyze',
    subtitle: 'Use validated data to see performance in customisable dashboards',
    description:
      'We combine all relevant data sources and ensure data quality through automated tests. Be informed upfront to any trend change through our automated anomaly detection.',
  },
  {
    step: <Step3 />,
    icon: <Icon3 />,
    title: 'Optimize',
    subtitle: 'Improve your campaign performance with 25% through Smart Insights',
    description:
      'Our Smart Insights Engine will combine historic campaign performance, marketing mix modeling and validated learnings to give you a clear holistic understanding in marketing performance and incrementality.',
  },
];
const ThreeEasySteps = () => {
  return (
    <>
      <Card
        variant="heading"
        className="rounded-t-lg flex flex-col gap-5 mx-auto mt-10 md:mt-20 max-w-[1440px] w-full items-center"
      >
        <h1 className="font-Barlow font-medium text-[32px] leading-[100%] tracking-[0px] text-center text-white mx-auto">
          You can achieve this in just <span className="text-primary"> three easy steps</span>
        </h1>
      </Card>

      <div className="max-w-[1440px] mx-auto mt-1 mb-10 md:mb-20 grid grid-cols-1 lg:grid-cols-3 gap-1 ">
        {stepsContent.map((step, index) => (
          <StepCard key={index} {...step} />
        ))}
      </div>
    </>
  );
};

export default ThreeEasySteps;
