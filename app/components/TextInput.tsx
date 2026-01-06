import React, { useState } from "react";
import { cva } from "class-variance-authority";
import XIcon from "../icons/xicon";
import CheckIcon from "../icons/checkIcon";
import { twMerge } from "tailwind-merge";

type TextInputProps = {
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  variant?: "default" | "error" | "success";
  error?: string;
  disabled?: boolean;
  type?: string;
};

const inputClasses = cva(
  `
w-full h-full p-4 rounded
font-semi-bold text-black
placeholder:font-normal placeholder:text-base placeholder-linkM
transition-all duration-300 ease-out
bg-white/70 hover:bg-white focus:outline-none
`,
  {
    variants: {
      variant: {
        default: "",
        error: "border-2 border-error",
        success: "border-2 border-success"
      }
    },
    defaultVariants: { variant: "default" }
  }
);

const TextInput = ({
  placeholder,
  type,
  value,
  onChange,
  className,
  variant,
  disabled,
  error,
  ...props
}: TextInputProps & HTMLInputProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const isEmpty = value === undefined || value === "";
  return (
    <div className={twMerge("relative h-[51px] w-full max-w-[246px]", className)}>
      <input
        {...props}
        type={type || "text"}
        placeholder={isFocused ? "" : placeholder}
        value={value}
        disabled={disabled}
        onChange={onChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className={twMerge(
          inputClasses({ variant }),
          className,
          "pr-10",
          !isEmpty ? "bg-white" : "",
          disabled ? "pointer-events-none cursor-not-allowed opacity-60" : ""
        )}
      />
      {error && <p className='text-error font-sm'>{error}</p>}
      {variant === "success" && <CheckIcon className='text-success absolute top-3.5 right-3 h-6 w-6 opacity-100' />}

      {variant === "error" && <XIcon className='absolute top-3.5 right-3 h-6 w-6 opacity-100' />}
    </div>
  );
};

export default TextInput;
