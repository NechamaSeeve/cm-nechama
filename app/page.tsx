'use client';
import React from 'react';
import HomePage from './views/HomePage';
import HomePageData from './data/homePageData';

const Page = () => {
  return <HomePage homePageData={HomePageData} />;
};

export default Page;
