import React, { useState } from 'react';
import { cva } from 'class-variance-authority';
import XIcon from '../icons/xicon';
import CheckIcon from '../icons/checkIcon';

type TextInputProps = {
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  error?: boolean;
  success?: boolean;
};

const inputClasses = cva(
  `
w-[246px] h-[51px] p-4 rounded
font-barlow font-semibold text-base leading-none
placeholder:font-normal placeholder:text-base placeholder-linkM
transition-all transition-colors duration-300 ease-out
bg-white/70 hover:bg-white focus:outline-none
`,
  {
    variants: {
      state: {
        normal: '',
        error: 'border-2 border-error',
        success: 'border-2 border-success',
      },
    },
    defaultVariants: { state: 'normal' },
  }
);

const TextInput = ({ placeholder, value, onChange, className, error, success }: TextInputProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const appliedState = error ? 'error' : success ? 'success' : 'normal';
  const textColorClass = error ? 'text-error' : 'text-tertiary';

  return (
    <div className="relative w-[246px] h-[51px]">
      <input
        type="text"
        placeholder={isFocused ? '' : placeholder}
        value={value}
        onChange={onChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className={`${inputClasses({ state: appliedState })} ${className || ''} ${textColorClass} pr-10`}
      />
      {appliedState === 'success' && (
        <CheckIcon className="absolute w-6 h-6 top-3.5 left-[206px] opacity-100" />
      )}
      {appliedState === 'error' && (
        <XIcon className="absolute w-6 h-6 top-3.5 left-[206px] opacity-100" />
      )}
    </div>
  );
};

export default TextInput;
