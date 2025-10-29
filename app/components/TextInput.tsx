import React, { useState } from 'react';
import { cva } from 'class-variance-authority';
import XIcon from '../icons/xicon';
import CheckIcon from '../icons/checkIcon';
import { twMerge } from 'tailwind-merge';

type TextInputProps = {
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  variant?: 'default' | 'error' | 'success';
};

const inputClasses = cva(
  `
w-full h-full p-4 rounded
font-barlow font-semibold text-base leading-none
placeholder:font-normal placeholder:text-base placeholder-linkM
transition-all transition-colors duration-300 ease-out
bg-white/70 hover:bg-white focus:outline-none
`,
  {
    variants: {
      variant: {
        default: '',
        error: 'border-2 border-error',
        success: 'border-2 border-success',
      },
    },
    defaultVariants: { variant: 'default' },
  }
);

const TextInput = ({ placeholder, value, onChange, className, variant }: TextInputProps) => {
  const [isFocused, setIsFocused] = useState(false);
  return (
    <div className="relative w-[246px] h-[51px]">
      <input
        type="text"
        placeholder={isFocused ? '' : placeholder}
        value={value}
        onChange={onChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className={twMerge(inputClasses({ variant }), className, 'pr-10')}
      />
      {variant === 'success' && (
        <CheckIcon className="absolute w-6 h-6 top-3.5 right-3 opacity-100" />
      )}

      {variant === 'error' && <XIcon className="absolute w-6 h-6 top-3.5 right-3 opacity-100" />}
    </div>
  );
};

export default TextInput;
