import React from 'react';

type ButtonProps = {
  variant?: 'contained' | 'outlined' | 'text';
  color?: 'primary' | 'secondary' | 'tertiary';
  onClick?: () => void;
  children: React.ReactNode;
};

const BORDERED = 'bg-transparent border-2';
const TRANSPARENT = 'bg-transparent border-0';

const VARIANT_CLASSES = {
  contained: {
    primary: 'bg-primary text-secondary',
    secondary: 'bg-secondary text-white ',
    tertiary: 'bg-tertiary text-white ',
  },
  outlined: {
    primary: `${BORDERED} border-primary text-primary `,
    secondary: `${BORDERED} border-secondary text-primary `,
    tertiary: `${BORDERED} border-tertiary text-primary `,
  },
  text: {
    primary: `${TRANSPARENT} text-primary `,
    secondary: `${TRANSPARENT} text-secondary `,
    tertiary: `${TRANSPARENT} text-tertiary `,
  },
};

const BASE_CLASSES = `flex flex-row items-center justify-center
  w-[120px] h-[51px]
  px-[40px] py-[16px]
  gap-[10px]
  rounded-[4px]
  font-barlow font-semibold text-[16px] leading-[100%] tracking-[0px]
  transition-all duration-300 ease-out`;

const Button = ({ variant = 'contained', color = 'primary', onClick, children }: ButtonProps) => {
  return (
    <button
      onClick={onClick}
      type="button"
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant][color]}`}
    >
      {children}
    </button>
  );
};
export default Button;
