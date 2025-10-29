import Image from 'next/image';
import Link from './Link';

const Footer = () => {
  return (
    <footer className="w-full bg-footer px-10 py-8 flex flex-col gap-10">
      <div className="flex flex-wrap items-start justify-start gap-10 lg:gap-36">
        <div className="flex flex-wrap items-center gap-4 max-w-2xl">
          <div className="relative w-14 h-6 shrink-0">
            <Image src="/logo.png" alt="Logo" fill className="object-contain" />
          </div>

          <span className="font-[Barlow] font-normal text-base leading-[19px] tracking-wide text-white shrink-0">
            CampaignMeister
          </span>

          <div className="h-6 border-l-2 border-secondary shrink-0" />

          <p className="text-xs font-medium font-[Barlow] text-white flex-1 min-w-[250px]">
            Boost your campaign performance with over 25% by fixing your campaign data
          </p>
        </div>

        <div className="flex flex-wrap gap-10 min-w-[500px]">
          <div className="flex flex-col gap-8">
            <span className="text-xl font-normal font-[Barlow] text-white leading-tight">
              Navigation
            </span>

            <div className="flex flex-col items-start gap-4">
              <Link
                href="/introduction"
                className="text-base font-semibold font-[Barlow] leading-relaxed"
                color="linkM"
              >
                Introduction
              </Link>
              <Link
                href="/campaign-optimisation-engine"
                className="text-base font-semibold font-[Barlow] leading-relaxed text-right"
                color="linkM"
              >
                Campaign Optimisation Engine
              </Link>
              <Link
                href="/implement-in-three-steps"
                className="text-base font-semibold font-[Barlow] leading-relaxed"
                color="linkM"
              >
                Implement in three steps
              </Link>
              <Link
                href="/campaignmeisters-building-blocks"
                className="text-base font-semibold font-[Barlow] leading-relaxed"
                color="linkM"
              >
                CampaignMeisters building blocks
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-start gap-4">
            <span className="text-xl font-normal font-[Barlow] text-white">Legal</span>

            <Link
              href="/privacy-policy"
              className="font-[Barlow] font-semibold text-base leading-relaxed"
              color="linkM"
            >
              Privacy Policy
            </Link>

            <Link
              href="/cookie-policy"
              className="font-[Barlow] font-semibold text-base leading-relaxed"
              color="linkM"
            >
              Cookie Policy
            </Link>

            <Link
              href="/terms-and-conditions"
              className="font-[Barlow] font-semibold text-base leading-relaxed"
              color="linkM"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>

      <div className="flex justify-start items-center">
        <p className="text-xs font-medium font-[Barlow] leading-tight text-white">
          © 2022, CampaignMeister is a product of{' '}
          <span className="font-semibold underline text-primary">Human Data Associates</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
