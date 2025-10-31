'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import Hero from './collection/Hero';
import BoostPerformance from './collection/BoostPerformance';
import BuildingBlocks from './collection/BuildingBlocks';

const Page = () => {
  return (
    <div className=" bg-tertiary px-4 md:px-10">
      <Hero />
      <BoostPerformance />
      <BuildingBlocks />
    </div>
  );
};

export default Page;
