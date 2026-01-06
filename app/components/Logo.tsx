import Image, { ImageProps } from "next/image";
import Link from "./Link";

type LogoProps = {
  size?: "sm" | "md";
  image: ImageProps;
};

const Logo = ({ image }: LogoProps) => {
  return (
    <Link href='/' className='flex items-center justify-between gap-2 md:gap-4'>
      <Image src={image.src} alt={image.alt} width={image.width} height={image.height} className='object-contain' />
    </Link>
  );
};

export default Logo;
