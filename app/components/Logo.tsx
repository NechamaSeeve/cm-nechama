import Image from 'next/image';
import Link from './Link';

type LogoProps = {
  size?: 'sm' | 'md';
};

const Logo = ({ size = 'md' }: LogoProps) => {
  return (
    <Link href="/" className="flex gap-2 md:gap-4 justify-between items-center">
      <Image
        src="/cm-logo.png"
        alt="Logo"
        width={size === 'sm' ? 192 : 220}
        height={size === 'sm' ? 24 : 28}
        className="object-contain"
      />
    </Link>
  );
};

export default Logo;
