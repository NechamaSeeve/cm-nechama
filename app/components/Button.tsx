import { cva } from "class-variance-authority";
import React from "react";

type ButtonProps = {
  type?: "button" | "submit" | "reset";
  variant?: "contained" | "outlined" | "text";
  color?: "primary" | "secondary" | "tertiary";
  onClick?: () => void;
  children: React.ReactNode;
};

const baseClasses = `
 flex items-center justify-center
  gap-2.5
  rounded
  transition-all duration-300 ease-out
  font-semi-bold`;

const BUTTON_VARIANTS = cva(baseClasses, {
  variants: {
    variant: {
      contained: "px-10 py-4  h-[51px] cursor-pointer ",
      outlined: "px-10 py-4  h-[51px] bg-transparent border-2 cursor-pointer hover:bg-white/10 active:bg-white/20",
      text: "px-10 py-4  h-[51px] bg-transparent border-0 cursor-pointer hover:bg-white/10 active:bg-white/20",
      link: `
        inline-flex items-center
        text-linkM
        cursor-pointer
        gap-0
      `
    },
    color: {
      primary: "",
      secondary: "",
      tertiary: "",
      linkM: ""
    },
    disabled: {
      true: "opacity-60 pointer-events-none cursor-not-allowed",
      false: ""
    }
  },
  compoundVariants: [
    {
      variant: "contained",
      color: "primary",
      className: `bg-primary text-secondary hover:bg-transparent border-2 border-transparent  hover:border-primary  hover:text-primary`
    },
    {
      variant: "contained",
      color: "secondary",
      className: `bg-secondary text-white hover:bg-transparent border-2 border-transparent  hover:border-secondary  hover:text-primary`
    },
    {
      variant: "contained",
      color: "tertiary",
      className: `bg-tertiary text-white hover:bg-transparent border-2 border-transparent  hover:border-tertiary  hover:text-primary`
    },
    { variant: "outlined", color: "primary", className: "border-primary text-primary" },
    { variant: "outlined", color: "secondary", className: "border-secondary text-primary" },
    { variant: "outlined", color: "tertiary", className: "border-tertiary text-primary" },
    { variant: "text", color: "primary", className: "text-primary" },
    { variant: "text", color: "secondary", className: "text-secondary" },
    { variant: "text", color: "tertiary", className: "text-tertiary" },
    { variant: "link", color: "linkM", className: "text-linkM hover:text-primary" },
    { variant: "link", color: "primary", className: "text-primary" }
  ],
  defaultVariants: {
    variant: "contained",
    color: "primary"
  }
});

const Button = ({
  variant,
  color,
  onClick,
  children,
  type,
  disabled,
  ...props
}: ButtonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) => {
  return (
    <button
      {...props}
      onClick={onClick}
      type={type}
      disabled={disabled}
      className={BUTTON_VARIANTS({ variant, color, disabled })}
    >
      {children}
    </button>
  );
};
export const buttonClasses = BUTTON_VARIANTS;
export default Button;
