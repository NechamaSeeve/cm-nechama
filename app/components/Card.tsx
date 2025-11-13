import React from 'react';
import { twMerge } from 'tailwind-merge';
import { cva } from 'class-variance-authority';

type CardProps = {
  variant?: 'section' | 'card' | 'heading' | 'form';
  className?: string;
  children: React.ReactNode;
};

const cardVariants = cva('bg-secondary opacity-100', {
  variants: {
    variant: {
      heading:
        'rounded-t-2xl py-10 px-5 md:px-10 md:py-20 max-w-[1440px] w-full mx-auto mb-0.5 mt-10 md:mt-20',
      card: '',
      section: 'px-6 py-4 md:px-10 md:py-6',
      form: 'px-8 py-10 border border-white/20',
    },
  },
});

const Card = ({ variant, className = '', children }: CardProps) => {
  return <div className={twMerge(cardVariants({ variant }), className)}>{children} </div>;
};
export default Card;
