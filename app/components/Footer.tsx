import Image from 'next/image';
import Link from './Link';
const Footer = () => {
  return (
    <footer className="w-full h-[322px] bg-footer relative">
      <div className=" top-10 left-10 w-[685px] h-[30px] relative">
        <Image
          src="/logo.png"
          alt="Logo"
          width={53}
          height={24}
          className="absolute left-0 top-1/2 -translate-y-1/2"
        />

        <span className="absolute left-[66.12px] top-1/2 -translate-y-1/2 w-[123px] h-[19px] text-[15.75px] leading-[100%] tracking-[0.26px] font-normal font-[Barlow] text-white">
          CampaignMeister
        </span>
        <div
          className="absolute left-[229.12px] top-0 h-[30px] border-l-2"
          style={{ borderColor: '#173158' }}
        ></div>

        <span className="absolute left-[269.12px] top-1/2 -translate-y-1/2  h-3.5 text-[12px] font-medium font-[Barlow] text-white">
          Boost your campaign performance with over 25% by fixing your campaign data
        </span>
      </div>
      <div className="absolute top-10 left-[866px] w-60 h-48 flex flex-col items-start">
        <span className="w-[95px] h-6 text-[20px] font-normal font-[Barlow] leading-[100%] tracking-[0px] text-white mb-8">
          Navigation
        </span>

        <div className="flex flex-col items-start gap-4">
          <Link
            href="/introduction"
            className="h-[22px] text-[16px] font-semibold font-[Barlow] leading-[140%]"
            color="linkM"
          >
            Introduction
          </Link>

          <Link
            href="/campaign-optimisation-engine"
            className="w-[216px] h-[22px] text-[16px] font-semibold font-[Barlow] leading-[140%] text-right flex items-center"
            color="linkM"
          >
            Campaign Optimisation Engine
          </Link>
          <Link
            href="/implement-in-three-steps"
            className="h-[22px] text-[16px] font-semibold font-[Barlow] leading-[140%]"
            color="linkM"
          >
            Implement in three steps
          </Link>
          <Link
            href="/campaignmeisters-building-blocks"
            className="h-[22px] text-[16px] font-semibold font-[Barlow] leading-[140%]"
            color="linkM"
          >
            CampaignMeisters building blocks
          </Link>
        </div>
      </div>

      <div className="absolute top-10 left-[1165px] w-[138px] flex flex-col items-start">
        <span className="text-[20px] font-normal font-[Barlow] text-white">Legal</span>
        <Link
          href="/privacy-policy"
          className="mt-8 font-[Barlow] font-semibold text-[16px] leading-[140%]"
          color="linkM"
        >
          Privacy Policy
        </Link>
        <Link
          href="/Cookie Policy"
          className="mt-4 font-[Barlow] font-semibold text-[16px] leading-[140%]"
          color="linkM"
        >
          Cookie Policy
        </Link>
        <Link
          href="/terms-and-conditions"
          className="mt-4 font-[Barlow] font-semibold text-[16px] leading-[140%]"
          color="linkM"
        >
          Terms & Conditions
        </Link>
      </div>

      <div className="absolute bottom-7 left-10 h-3.5 flex justify-end items-center text-right">
        <p className="text-[12px] font-medium font-[Barlow] leading-[100%] text-white">
          © 2022, CampaignMeister is a product of{' '}
          <span className="font-semibold underline text-[12px] text-primary">
            Human Data Associates
          </span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
