import Link from '../../components/Link';
import Logo from '../../components/Logo';

export interface FooterSectionProps {
  branding: {
    logoImage: {
      src: string;
      alt: string;
      width: number;
      height: number;
    };
    description: {
      desktop: string;
      mobile: string;
    };
  };
  navLinks: NavSectionProps[];

  copyright: {
    desktop: { text: string; highlighted: string };
    mobile: { text: string; highlighted: string; end: string };
  };
}
export interface NavSectionProps {
  label: string;
  desktopLinks: { name: string; href: string }[];
  mobileLinks: { name: string; href: string }[];
  links: { name: string; href: string }[];
}

const NavSection = ({ label, desktopLinks, mobileLinks, links }: NavSectionProps) => {
  return (
    <div className="flex flex-col items-start gap-8 md:w-auto md:mt-0">
      <span className="font-xl-med">{label}</span>

      {desktopLinks?.length > 0 && (
        <div className="hidden md:flex flex-col items-start gap-4">
          {desktopLinks.map((link, index) => (
            <Link key={`link-${index}`} href={link.href} className="font-semi-bold" color="linkM">
              {link.name}
            </Link>
          ))}
        </div>
      )}

      {mobileLinks?.length > 0 && (
        <div className="flex flex-col items-start gap-4 md:hidden">
          {mobileLinks.map((link, index) => (
            <Link key={`link-${index}`} href={link.href} className="font-semi-bold" color="linkM">
              {link.name}
            </Link>
          ))}
        </div>
      )}

      {links?.length > 0 && (
        <div className="flex flex-col items-start gap-4">
          {links.map((link, index) => (
            <Link key={`link-${index}`} href={link.href} className="font-semi-bold" color="linkM">
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

const FooterSection = ({ branding, navLinks, copyright }: FooterSectionProps) => {
  return (
    <footer className="w-full bg-footer flex flex-col px-5 pt-6 pb-10 md:pt-10 md:pb-7 md:pr-32 md:pl-10 md:gap-10 overflow-x-hidden -mt-px">
      <div className="w-full max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row flex-wrap items-start justify-between gap-[60px]">
          <div className="flex flex-col items-start md:flex-row md:text-left gap-4 md:gap-10 max-w-2xl md:items-center">
            <Logo size="sm" />
            <div className="border-secondary shrink-0 w-full h-0 border-t-2 md:h-6 md:w-px md:border-l-2 md:border-t-0" />
            <p className="font-sm-med">
              <span className="block md:hidden">{branding.description.mobile}</span>
              <span className="hidden md:inline whitespace-nowrap">
                {branding.description.desktop}
              </span>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-[60px] md:gap-20 items-start">
            {navLinks.map((navLinks, index) => (
              <NavSection
                key={`section-${index}`}
                label={navLinks.label}
                desktopLinks={navLinks.desktopLinks}
                mobileLinks={navLinks.mobileLinks}
                links={navLinks.links}
              />
            ))}
          </div>
        </div>

        <div className="flex md:justify-start mt-[60px]">
          <p className="font-sm-med block md:hidden leading-[140%]">
            {copyright.mobile.text}
            <br />
            <span className="font-semibold underline text-primary">
              {copyright.mobile.highlighted}
            </span>
            <br />
            <br />
            {copyright.mobile.end}
          </p>

          <p className="font-sm-med hidden md:block">
            {copyright.desktop.text}{' '}
            <span className="font-semibold underline text-primary">
              {copyright.desktop.highlighted}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
