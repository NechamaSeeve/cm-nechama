import React from 'react';
import Check from '../icons/Check';
import { cva } from 'class-variance-authority';
import { twMerge } from 'tailwind-merge';

type CheckboxProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: React.ReactNode;
  variant?: 'default' | 'error' | 'success';
};

const checkboxClasses = cva(
  `
  w-8 h-8 md:w-5 md:h-5 rounded-md border-2 transition-all transition-colors duration-300 ease-out
  flex items-center justify-center
  hover:border-primary
  `,
  {
    variants: {
      variant: {
        default: 'border-linkM',
        error: 'border-error',
        success: 'border-linkM',
      },
    },
    defaultVariants: { variant: 'default' },
  }
);

const Checkbox = ({ label, variant = 'default', checked, onChange }: CheckboxProps) => {
  const isError = variant === 'error';
  return (
    <label className="flex items-center gap-2.5">
      <input
        type="checkbox"
        checked={checked}
        disabled={isError}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only"
      />

      <div
        className={twMerge(
          checkboxClasses({ variant }),
          checked ? 'bg-primary border-primary' : '',
          isError ? 'cursor-not-allowed hover:border-error' : 'cursor-pointer'
        )}
      >
        {checked && <Check />}
      </div>

      {label}
    </label>
  );
};

export default Checkbox;
