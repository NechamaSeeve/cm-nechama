import Link from './Link';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="w-full bg-footer  flex flex-col px-5 pt-6 pb-10 md:pt-10 md:pb-7 md:pr-32 md:pl-10 md:gap-10 overflow-x-hidden -mt-px">
      <div className="w-full max-w-[1440px] mx-auto ">
        <div className="flex flex-col md:flex-row flex-wrap items-start justify-between gap-[60px]  ">
          <div className="flex flex-col items-start  md:flex-row   md:text-left gap-4 md:gap-10 max-w-2xl md:items-center">
            <Logo size="sm" />

            <div
              className="border-secondary shrink-0
             w-full h-0 border-t-2
             md:h-6 md:w-px md:border-l-2 md:border-t-0 "
            />

            <p className="font-sm-med">
              <span className="block md:hidden">The art of Campaign Optimisation</span>
              <span className="hidden  md:inline whitespace-nowrap ">
                Boost your campaign performance with over 25% by fixing your campaign data
              </span>
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-[60px] md:gap-20 items-start md:items-start">
            <div className="flex flex-col items-start  gap-8 md:w-auto  md:mx-0  md:mt-0 ">
              <span className="font-xl-med">Navigation</span>

              <div className="hidden md:flex flex-col items-start gap-4">
                <Link href="/introduction" className="font-semi-bold" color="linkM">
                  Introduction
                </Link>
                <Link href="/campaign-optimisation-engine" className="font-semi-bold" color="linkM">
                  Campaign Optimisation Engine
                </Link>
                <Link href="/implement-in-three-steps" className="font-semi-bold" color="linkM">
                  Implement in three steps
                </Link>
                <Link
                  href="/campaignmeisters-building-blocks"
                  className="font-semi-bold"
                  color="linkM"
                >
                  CampaignMeisters building blocks
                </Link>
              </div>
              <div className="flex flex-col items-start gap-4 md:hidden">
                <Link href="/introduction" className="font-semi-bold" color="linkM">
                  The art of optimizing
                </Link>
                <Link href="/Boost-your-campaigns" className="font-semi-bold" color="linkM">
                  Boost your campaigns
                </Link>
                <Link href="/Start-optimizing-now" className="font-semi-bold" color="linkM">
                  Start optimizing now
                </Link>
              </div>
            </div>

            <div className="flex flex-col items-start gap-8  md:mt-0 ">
              <span className="font-xl-med ">Legal</span>
              <div className="flex flex-col items-start gap-4">
                <Link href="/privacy-policy" className="font-semi-bold" color="linkM">
                  Privacy Policy
                </Link>

                <Link href="/cookie-policy" className="font-semi-bold" color="linkM">
                  Cookie Policy
                </Link>

                <Link href="/terms-and-conditions" className="font-semi-bold" color="linkM">
                  Terms & Conditions
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className=" flex  md:justify-start  mt-[60px] ">
          <p className="font-sm-med block md:hidden ">
            CampaignMeister is a product of
            <br />
            <span className="font-semibold underline text-primary">Human Data Associates</span>
            <br />
            <br />© 2022
          </p>

          <p className="font-sm-med hidden md:block">
            © 2022, CampaignMeister is a product of{' '}
            <span className="font-semibold underline text-primary">Human Data Associates</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
