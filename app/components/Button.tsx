import React from "react";


type ButtonProps = {
    variant?: "contained" | "outlined" | "text";
    color?: "primary" | "secondary" | "tertiary";
    onClick?: () => void;
    children: React.ReactNode;
}

 const Button =({variant = "contained", color = "primary", onClick, children} : ButtonProps)  => {
    const baseClasses =  `flex flex-row items-center justify-center
  w-[120px] h-[51px]
  px-[40px] py-[16px]
  gap-[10px]
  rounded-[4px]
  font-barlow font-semibold text-[16px] leading-[100%] tracking-[0px]
  transition-all duration-300 ease-out`

    
    const variantClasses = {
        contained:{
            primary: "bg-[#FCD130] text-[#173158] ",
            secondary: "bg-[#173158] text-[#FFFFFF] ",
            tertiary:  "bg-[#0A1C38] text-[#FFFFFF] ",
        },
        outlined: { 
            primary: "bg-transparent border-2 border-[#FCD130] text-[#FCD130] ",
            secondary: "bg-transparent border-2 border-[#173158] text-[#FCD130] ",
            tertiary: "bg-transparent border-2 border-[#0A1C38] text-[#FCD130] ",
        },
        text:{
            primary: "bg-transparent border-0 text-[#FCD130] ",
            secondary: "bg-transparent border-0 text-[#173158]",
            tertiary: "bg-transparent border-0 text-[#0A1C38] ",
        },
    }[variant][color];


    return(
    <button onClick={onClick} className={`${baseClasses} ${variantClasses}`}>
      {children}
    </button>

    );
    }
    export default Button;