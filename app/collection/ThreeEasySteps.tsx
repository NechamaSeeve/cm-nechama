import Step1 from 'icons/ILL Step1.svg';
import Step2 from 'icons/ILL Step2.svg';
import Step3 from 'icons/ILL step3.svg';
import Icon1 from 'icons/StepNumber1.svg';
import Icon2 from 'icons/StepNumber2.svg';
import Icon3 from 'icons/StepNumber3.svg';
const ThreeEasySteps = () => {
  return (
    <>
      <div className="w-full max-w-[1440px]  bg-secondary opacity-100 p-10 md:py-20 rounded-t-lg flex gap-5 mx-auto mt-10 md:mt-20 ">
        <h1 className="font-Barlow font-medium text-[32px] leading-[100%] tracking-[0px] text-center text-white mx-auto">
          You can achieve this in just <span className="text-primary"> three easy steps</span>
        </h1>
      </div>

      <div className="flex flex-col max-w-[1440px] mx-auto lg:flex-row  justify-center gap-1 mt-1 mb-20">
        <div className="flex-1 flex flex-col items-start justify-start bg-secondary opacity-100 px-6 py-8 min-h-[290px]">
          <Step1 className="mx-auto" />
          <div className="flex flex-col gap-5 w-[305.33px] mx-auto">
            <Icon1 />

            <h2 className="font-Barlow font-medium text-2xl leading-[140%] tracking-[0px]  text-primary ">
              Organise
            </h2>
            <p className="text-base font-Barlow font-semibold leading-[140%] tracking-[0px] text-white">
              Set up all your campaigns in one tool replacing hundreds of Excel Sheets
            </p>

            <p className="font-Barlow text-base font-normal leading-[140%] tracking-[0px] text-white">
              Create Smart Campaigns with clear goals, objectives and tactics across all brands,
              channels and agencies. Import all historic campaigns and learn about your performance
              drivers immediately.
            </p>
          </div>
        </div>
        <div className="flex-1 flex flex-col items-start justify-start bg-secondary opacity-100 px-6 py-8 min-h-[290px]">
          <Step2 className="mx-auto" />

          <div className="flex flex-col gap-5 w-[305.33px] mx-auto">
            <Icon2 />

            <h2 className="font-Barlow font-medium text-2xl leading-[140%] tracking-[0px]  text-primary ">
              Analyse
            </h2>
            <p className="text-base font-Barlow font-semibold leading-[140%] tracking-[0px] text-white">
              Use validated data to see performance in customisable dashboards
            </p>

            <p className="font-Barlow text-base font-normal leading-[140%] tracking-[0px] text-white">
              We combine all relevant data sources and ensure data quality through automated tests.
              Be informed upront to any trend change through our automated anomaly detection.
            </p>
          </div>
        </div>
        <div className="flex-1 flex flex-col items-start justify-start bg-secondary opacity-100 px-6 py-8 min-h-[290px]">
          <Step3 className="mx-auto" />

          <div className="flex flex-col gap-5 w-[305.33px] mx-auto">
            <Icon3 />
            <h2 className="font-Barlow font-medium text-2xl leading-[140%] tracking-[0px]  text-primary ">
              Optimise
            </h2>
            <p className="text-base font-Barlow font-semibold leading-[140%] tracking-[0px] text-white">
              Improve your campaign performance with 25% through Smart Insights
            </p>

            <p className="font-Barlow text-base font-normal leading-[140%] tracking-[0px] text-white">
              Our Smart Insights Engine will combine historic campaign performance, marketing mix
              modeling and validated learnings to give you a clear holistic understanding in
              marketing performance and incrementality.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default ThreeEasySteps;
