import Image from 'next/image';

type LogoProps = {
  size?: 'sm' | 'md';
};

const Logo = ({ size = 'md' }: LogoProps) => {
  return (
    <div className="flex gap-2 md:gap-4 justify-between items-center">
      <Image
        src="/CM logo.png"
        alt="Logo"
        width={size === 'sm' ? 193 : 220.56}
        height={size === 'sm' ? 24.27 : 28.24}
        className="object-contain"
      />
    </div>
  );
};

export default Logo;
