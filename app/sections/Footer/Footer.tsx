import Logo from "../../components/Logo";
import NavSection from "./FooerComponents/NavSection";
import { ImageProps } from "next/image";
import { RichText } from "@/components/RichText";
import type { StoryblokRichtext } from "../../../.storyblok/types/storyblok";

export interface FooterSectionProps {
  branding: {
    logoImage: ImageProps;
    description: {
      desktop: string;
      mobile: string;
    };
  };
  navLinks: NavSectionProps[];
  copyright: StoryblokRichtext;
  copyrightMobile: StoryblokRichtext;
}
export interface NavSectionProps {
  label: string;
  desktopLinks: { name: string; href: string }[];
  mobileLinks: { name: string; href: string }[];
  links: { name: string; href: string }[];
}

const FooterSection = ({
  branding,
  navLinks,
  copyright,
  copyrightMobile,
  ...props
}: FooterSectionProps & HTMLFooterProps) => {
  return (
    <footer
      {...props}
      className='bg-footer -mt-px flex w-full flex-col overflow-x-hidden px-5 pt-6 pb-10 md:gap-10 md:pt-10 md:pr-32 md:pb-7 md:pl-10'
    >
      <div className='mx-auto w-full max-w-[1440px]'>
        <div className='flex flex-col flex-wrap items-start justify-between gap-[60px] md:flex-row'>
          <div className='flex max-w-2xl flex-col items-start gap-4 md:flex-row md:items-center md:gap-10 md:text-left'>
            <Logo image={branding.logoImage} />
            <div className='border-secondary h-0 w-full shrink-0 border-t-2 md:h-6 md:w-px md:border-t-0 md:border-l-2' />
            <p className='font-sm-med'>
              <span className='block md:hidden'>{branding.description.mobile}</span>
              <span className='hidden whitespace-nowrap md:inline'>{branding.description.desktop}</span>
            </p>
          </div>

          <div className='flex flex-col items-start gap-[60px] sm:flex-row md:gap-20'>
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

        <div className='mt-[60px] flex md:justify-start'>
          <span className='font-sm-med block leading-[140%] whitespace-pre-wrap md:hidden'>
            <RichText content={copyrightMobile} className='whitespace-pre-wrap' />
          </span>

          <span className='font-sm-med hidden md:block'>
            <RichText content={copyright} />
          </span>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
