'use client';
import React, { useState } from 'react';
import Hero from './collection/Hero';
import BoostPerformance from './collection/BoostPerformance';
import BuildingBlocks from './collection/BuildingBlocks';
import ThreeEasySteps from './collection/ThreeEasySteps';
import CallToAction from './collection/CallToAction';

const Page = () => {
  return (
    <main className="bg-tertiary px-5 md:px-10 overflow-x-hidden">
      <Hero />
      <BoostPerformance />
      <BuildingBlocks />
      <ThreeEasySteps />
      <CallToAction />
    </main>
  );
};

export default Page;
