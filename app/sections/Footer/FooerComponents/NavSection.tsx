import Link from '@/components/Link';
import { NavSectionProps } from '../Footer';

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

export default NavSection;
