import Link from './Link';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="w-full bg-footer px-6 py-10 flex flex-col gap-[60px] md:px-10 md:py-8 md:gap-10 overflow-x-hidden">
      <div className="w-full max-w-[1440px] mx-auto ">
        <div className="flex flex-col md:flex-row flex-wrap items-start justify-start md:gap-10 lg:gap-36">
          <div className="flex flex-col items-start  md:flex-row flex-wrap  md:text-left  gap-4 max-w-2xl">
            <Logo size="sm" />

            <div
              className="border-secondary shrink-0
             w-[280px] h-0 border-t-2
             md:h-6 md:w-0 md:border-l-2 md:border-t-0"
            />

            <p className="text-xs font-medium font-Barlow  text-white flex-1 min-w-[250px]">
              <span className="block md:hidden">The art of Campaign Optimisation</span>
              <span className="hidden md:block mt-1.5 ">
                Boost your campaign performance with over 25% by fixing your campaign data
              </span>
            </p>
          </div>

          <div className="flex flex-col items-start gap-8 md:w-auto  md:mx-0 mt-12 md:mt-0 ">
            <span className="text-xl font-normal font-Barlow text-white leading-tight ">
              Navigation
            </span>

            <div className="flex flex-col items-start gap-4">
              <Link
                href="/introduction"
                className="text-base font-semibold font-Barlow leading-relaxed"
                color="linkM"
              >
                Introduction
              </Link>
              <Link
                href="/campaign-optimisation-engine"
                className="text-base font-semibold font-Barlow leading-relaxed text-right"
                color="linkM"
              >
                Campaign Optimisation Engine
              </Link>
              <Link
                href="/implement-in-three-steps"
                className="text-base font-semibold font-Barlow leading-relaxed"
                color="linkM"
              >
                Implement in three steps
              </Link>
              <Link
                href="/campaignmeisters-building-blocks"
                className="text-base font-semibold font-Barlow leading-relaxed"
                color="linkM"
              >
                CampaignMeisters building blocks
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-start gap-4 mt-12 md:mt-0">
            <span className="text-xl font-normal font-Barlow text-white mb-4">Legal</span>

            <Link
              href="/privacy-policy"
              className="font-Barlow font-semibold text-base leading-relaxed"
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
              className="font-Barlow font-semibold text-base leading-relaxed"
              color="linkM"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-center md:justify-start items-center text-center md:text-left mt-4 gap-2">
          <p className="text-xs font-medium font-Barlow leading-tight text-white">
            © 2022, CampaignMeister is a product of{' '}
            <span className="font-semibold underline text-primary">Human Data Associates</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
