'use client';
import React from 'react';
import Image from 'next/image';
import Button from './Button';
import Link from './Link';

const Header = () => {
  return (
    <header
      className=" w-full h-24 flex flex-row justify-between items-center px-10 mx-auto
                       bg-tertiary/80 backdrop-blur-[32px] text-white"
    >
      <div className="relative ml-10 my-[33.88px] w-[60.59px] h-[26.24px]">
        <div className="absolute left-0 top-0 w-[60.59px] h-[28.24px]">
          <Image src="/logo.png" alt="Logo" fill className="object-contain" />
        </div>
        <div
          className="absolute text-white"
          style={{ left: '75.56px', top: '4.12px', width: '141px', height: '22px' }}
        >
          <p className="font-[Barlow] font-normal text-[18px] leading-[100%] tracking-[0.3px]">
            CampaignMeister
          </p>
        </div>
      </div>

      <div className="flex items-center w-[579px] h-[51px] gap-[30px] pt-[13.5px] pb-[13.5px] ml-[821px]">
        <div className="w-[119px] h-[22px] flex items-center">
          <Link
            href="/"
            color="linkM"
            className="block w-full h-full font-[Barlow] font-semibold text-[16px] leading-[22px] whitespace-nowrap"
          >
            Art of optimising
          </Link>
        </div>

        <div className="w-[86px] h-[22px] flex items-center">
          <Link
            href="/"
            color="linkM"
            className="block w-full h-full font-[Barlow] font-semibold text-[16px] leading-[22px] whitespace-nowrap"
          >
            Three Steps
          </Link>
        </div>

        <div className="w-[134px] h-[22px] flex items-center ">
          <Link
            href="/"
            color="linkM"
            className="block w-full h-full font-[Barlow] font-semibold text-[16px] leading-[22px] whitespace-nowrap"
          >
            Start optimisg now
          </Link>
        </div>

        <div>
          <Button variant="contained" color="secondary">
            Login
          </Button>
        </div>
      </div>
    </header>
  );
};
export default Header;
