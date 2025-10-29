'use client';
import React from 'react';
import Image from 'next/image';
import Button from './Button';
import Link from './Link';

const Header = () => {
  return (
    <header className="w-full flex flex-wrap justify-between items-center px-4 md:px-10 py-4 md:py-6 bg-tertiary/80 backdrop-blur-[32px] text-white">
      <div className="flex items-center gap-3">
        <div className="relative w-16 h-8">
          <Image src="/logo.png" alt="Logo" fill className="object-contain" />
        </div>

        <p className="font-[Barlow] font-normal text-lg md:text-xl leading-[100%] tracking-wide text-white truncate md:truncate-none">
          CampaignMeister
        </p>
      </div>

      <nav className="hidden sm:flex flex-wrap md:flex-nowrap items-center gap-3 md:gap-8 mt-3 md:mt-0">
        <Link href="/" color="linkM" className="font-[Barlow] font-semibold text-base leading-6 ">
          Art of optimising
        </Link>

        <Link href="/" color="linkM" className="font-[Barlow] font-semibold text-base leading-6 ">
          Three Steps
        </Link>

        <Link href="/" color="linkM" className="font-[Barlow] font-semibold text-base leading-6 ">
          Start optimising now
        </Link>
        <Button variant="contained" color="secondary">
          Login
        </Button>
      </nav>
      <div className="sm:hidden mt-3">
        <Button variant="contained" color="secondary">
          Login
        </Button>
      </div>
    </header>
  );
};
export default Header;
