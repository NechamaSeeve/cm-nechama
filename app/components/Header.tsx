'use client';
import React, { useState } from 'react';
import Link from './Link';
import Logo from './Logo';
import { Menu, X } from 'lucide-react';

type HeaderProps = {
  isAuthenticated?: boolean;
};
const Header = ({ isAuthenticated }: HeaderProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="w-full flex flex-wrap justify-between items-center px-4 md:px-10 py-4 md:py-6 bg-tertiary backdrop-blur-[32px] text-white overflow-x-hidden">
      <div className="w-full max-w-[1440px] mx-auto flex flex-wrap justify-between items-center  ">
        <div className="flex items-center gap-3">
          <Logo size="md" />
        </div>
        {isAuthenticated ? (
          <nav className="hidden sm:flex flex-wrap md:flex-nowrap items-center gap-3 md:gap-8 ">
            <Link
              href="/"
              color="linkM"
              className="font-[Barlow] font-semibold text-base leading-6 "
            >
              Art of optimising
            </Link>

            <Link
              href="/"
              color="linkM"
              className="font-[Barlow] font-semibold text-base leading-6 "
            >
              Three Steps
            </Link>

            <Link
              href="/"
              color="linkM"
              className="font-[Barlow] font-semibold text-base leading-6 "
            >
              Start optimising now
            </Link>
          </nav>
        ) : (
          <nav className="items-center hidden  sm:flex flex-wrap md:flex-nowrap  gap-3 md:gap-8 ">
            <Link href="/login" variant="contained" color="secondary">
              Login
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
            <>
              <Link
                href="/"
                color="linkM"
                className="font-Barlow font-semibold text-base leading-6 "
              >
                Art of optimising
              </Link>

              <Link
                href="/"
                color="linkM"
                className="font-Barlow font-semibold text-base leading-6 "
              >
                Three Steps
              </Link>

              <Link
                href="/"
                color="linkM"
                className="font-Barlow font-semibold text-base leading-6 "
              >
                Start optimising now
              </Link>
            </>
          </div>
        )}
        {!isAuthenticated && (
          <div className=" sm:hidden  flex flex-col gap-4  ">
            <Link
              href="/login"
              variant="contained"
              color="secondary"
              className="w-20 flex items-center justify-center"
            >
              Login
            </Link>
          </div>
        )}
        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-secondary opacity-100"></div>
      </div>
    </header>
  );
};
export default Header;
