'use client';
import React, { useState } from 'react';
import Link from '../../components/Link';
import Logo from '../../components/Logo';
import { Menu, X } from 'lucide-react';
export interface NavLinks {
  name: string;
  href: string;
}
export interface ButtonProps {
  name: string;
  href: string;
  variant: 'contained' | 'outlined' | 'text' | 'link';
  color: 'primary' | 'secondary' | 'tertiary' | 'linkM';
}
export interface HeaderSectionProps {
  logoImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  navLinks: NavLinks[];
  button: ButtonProps;
}

type HeaderProps = {
  isAuthenticated?: boolean;
};
const HeaderSection = ({ isAuthenticated, navLinks, button }: HeaderProps & HeaderSectionProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="w-full flex flex-wrap justify-between items-center px-4 md:px-10 py-4 md:py-6 bg-tertiary backdrop-blur-[32px] text-white overflow-x-hidden">
      <div className="w-full max-w-[1440px] mx-auto flex flex-wrap justify-between items-center  ">
        <Logo size="md" />

        {isAuthenticated ? (
          <nav className="hidden sm:flex flex-wrap md:flex-nowrap items-center gap-3 md:gap-8 ">
            {navLinks.map((item, index) => (
              <Link
                key={`navlink-${index}`}
                href={item.href}
                color="linkM"
                className="font-semi-bold leading-6"
              >
                {item.name}
              </Link>
            ))}
          </nav>
        ) : (
          <nav className="items-center hidden  sm:flex flex-wrap md:flex-nowrap  gap-3 md:gap-8 ">
            <Link href="/login" variant="contained" color="secondary">
              {button.name}
            </Link>
          </nav>
        )}
        {!!isAuthenticated && (
          <button
            className="sm:hidden items-center text-linkM"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {!!menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        )}
        {!!isAuthenticated && !!menuOpen && (
          <div className="sm:hidden mt-3 flex flex-col gap-4">
            {navLinks.map((item, index) => (
              <Link
                key={`navlink-${index}`}
                href={item.href}
                color="linkM"
                className="font-semi-bold leading-6"
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}
        {!isAuthenticated && (
          <div className=" sm:hidden  flex flex-col gap-4 ">
            <Link
              href="/login"
              variant="contained"
              color="secondary"
              className="w-20 flex items-center justify-center"
            >
              {button.name}
            </Link>
          </div>
        )}
        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-secondary opacity-100"></div>
      </div>
    </header>
  );
};
export default HeaderSection;
