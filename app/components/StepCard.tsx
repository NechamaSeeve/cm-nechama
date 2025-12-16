import React from "react";
import Card from "./Card";
import Image, { ImageProps } from "next/image";

type StepCardProps = {
  image: ImageProps;
  icon: ImageProps;
  title: string;
  subtitle: string;
  description: string;
};

const StepCard = ({ image, icon, title, subtitle, description }: StepCardProps) => {
  const { src, alt, width, height } = image;
  return (
    <Card
      variant='card'
      className='flex min-h-[290px] flex-1 flex-col items-start justify-start px-5 pt-6 pb-10 last:rounded-b-2xl md:p-[60px] lg:first:rounded-bl-2xl lg:last:rounded-br-2xl lg:last:rounded-bl-none'
    >
      <div className='mx-auto flex items-center justify-center'>
        <Image src={src} alt={alt} width={width} height={height} />
      </div>

      <div className='flex w-full flex-col gap-5'>
        <Image src={icon.src} alt={icon.alt} width={icon.width} height={icon.height} />
        <h2 className='text-title'>{title}</h2>
        <p className='font-semi-bold'>{subtitle}</p>
        <p className='text-description'>{description}</p>
      </div>
    </Card>
  );
};
export default StepCard;
