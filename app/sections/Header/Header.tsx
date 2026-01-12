"use client";
import React, { useState } from "react";
import Link from "../../components/Link";
import Logo from "../../components/Logo";
import { Menu, X } from "lucide-react";
import { ImageProps } from "next/image";
import LanguageSelector from "@/components/LanguageSelector";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import Button from "@/components/Button";

export interface NavLinks {
  name: string;
  href: string;
}
export interface ButtonProps {
  name: string;
  href: string;
  variant: "contained" | "outlined" | "text" | "link";
  color: "primary" | "secondary" | "tertiary" | "linkM";
}
export interface HeaderSectionProps {
  logoImage: ImageProps;
  navLinks: NavLinks[];
  button: ButtonProps;
}

type HeaderProps = {
  isAuthenticated?: boolean;
};

const HeaderSection = ({
  isAuthenticated,
  navLinks,
  logoImage,
  button,
  ...props
}: HeaderProps & HeaderSectionProps & HTMLHeadingProps) => {
  const { data: session } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const showLanguageSelector = pathname.endsWith("/login") || pathname.endsWith("/signup");
  isAuthenticated = !!session;
  return (
    <header
      {...props}
      className='bg-tertiary relative z-50 flex w-full flex-wrap items-center justify-between overflow-visible px-4 py-4 text-white backdrop-blur-[32px] md:px-10 md:py-6'
    >
      <div className='mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between'>
        <Logo image={logoImage} />

        {isAuthenticated ? (
          <nav className='hidden flex-wrap items-center gap-3 sm:flex md:flex-nowrap md:gap-8'>
            {navLinks.map((item, index) => (
              <Link key={`navlink-${index}`} href={item.href} color='linkM' className='font-semi-bold leading-6'>
                {item.name}
              </Link>
            ))}
            <Button onClick={() => signOut({ callbackUrl: "/" })}>Logout</Button>
            {showLanguageSelector && <LanguageSelector />}
          </nav>
        ) : (
          <nav className='hidden flex-wrap items-center gap-3 sm:flex md:flex-nowrap md:gap-8'>
            <Link href='/login' variant='contained' color='secondary'>
              {button.name}
            </Link>
            {showLanguageSelector && <LanguageSelector />}
          </nav>
        )}
        {!!isAuthenticated && (
          <button
            className='text-linkM items-center sm:hidden'
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label='Toggle menu'
          >
            {!!menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        )}
        {!!isAuthenticated && !!menuOpen && (
          <div className='mt-3 flex flex-col gap-4 sm:hidden'>
            {navLinks.map((item, index) => (
              <Link key={`navlink-${index}`} href={item.href} color='linkM' className='font-semi-bold leading-6'>
                {item.name}
              </Link>
            ))}
            <Button onClick={() => signOut({ callbackUrl: "/" })}>Logout</Button>
            {showLanguageSelector && <LanguageSelector />}
          </div>
        )}
        {!isAuthenticated && (
          <div className='flex flex-col gap-4 sm:hidden'>
            <Link
              href={button.href}
              variant={button.variant}
              color={button.color}
              className='flex w-20 items-center justify-center'
            >
              {button.name}
            </Link>
            {showLanguageSelector && <LanguageSelector />}
          </div>
        )}

        <div className='bg-secondary absolute bottom-0 left-0 h-0.5 w-full opacity-100'></div>
      </div>
    </header>
  );
};
export default HeaderSection;
