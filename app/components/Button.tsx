import { cva } from 'class-variance-authority';
import React from 'react';

type ButtonProps = {
  variant?: 'contained' | 'outlined' | 'text';
  color?: 'primary' | 'secondary' | 'tertiary';
  onClick?: () => void;
  children: React.ReactNode;
};

const baseClasses = `
  flex flex-row items-center justify-center
  w-[120px] h-[51px]
  px-[40px] py-[16px]
  gap-[10px]
  rounded-[4px]
  font-barlow font-semibold text-[16px] leading-[100%] tracking-[0px]
  transition-all duration-300 ease-out`;

const BUTTON_VARIANTS = cva(baseClasses, {
  variants: {
    variant: {
      contained: '',
      outlined: 'bg-transparent border-2',
      text: 'bg-transparent border-0',
    },
    color: {
      primary: '',
      secondary: '',
      tertiary: '',
    },
  },
  compoundVariants: [
    { variant: 'contained', color: 'primary', className: 'bg-primary text-secondary' },
    { variant: 'contained', color: 'secondary', className: 'bg-secondary text-white' },
    { variant: 'contained', color: 'tertiary', className: 'bg-tertiary text-white' },
    { variant: 'outlined', color: 'primary', className: 'border-primary text-primary' },
    { variant: 'outlined', color: 'secondary', className: 'border-secondary text-primary' },
    { variant: 'outlined', color: 'tertiary', className: 'border-tertiary text-primary' },
    { variant: 'text', color: 'primary', className: 'text-primary' },
    { variant: 'text', color: 'secondary', className: 'text-secondary' },
    { variant: 'text', color: 'tertiary', className: 'text-tertiary' },
  ],
  defaultVariants: {
    variant: 'contained',
    color: 'primary',
  },
});

const Button = ({ variant, color, onClick, children }: ButtonProps) => {
  return (
    <button onClick={onClick} type="button" className={BUTTON_VARIANTS({ variant, color })}>
      {children}
    </button>
  );
};
export default Button;
