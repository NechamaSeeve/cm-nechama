import Image from 'next/image';

type LogoProps = {
  size?: 'sm' | 'md';
};

const Logo = ({ size = 'md' }: LogoProps) => {
  const dimensions = size === 'sm' ? 'w-14 h-6' : 'w-16 h-8';
  const textSize = size === 'sm' ? 'text-base leading-[19px]' : 'text-lg md:text-xl leading-[100%]';

  return (
    <div className="flex gap-2 md:gap-4 justify-between items-center">
      <div className={`relative ${dimensions}`}>
        <Image src="/Logo.png" alt="Logo" fill className="object-contain" />
      </div>
      <p
        className={`font-[Barlow] font-normal ${textSize} tracking-wide text-white truncate md:truncate-none`}
      >
        CampaignMeister
      </p>
    </div>
  );
};

export default Logo;
