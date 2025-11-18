import React from 'react';

export interface HeroData {
  heading: {
    primaryText: string;
    secondaryText: string;
  };
  description: string;
  form?: boolean;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}
export interface BoostPerformanceCard {
  icon: React.ReactNode;
  title: string;
  description: string;
}
export interface BoostPerformanceData {
  title: {
    front: string;
    middle: string;
    end: string;
  };
  description: {
    mobile: string;
    desktop: string;
  };
  cards: BoostPerformanceCard[];
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

export interface BuildingBlockCard {
  icon: React.ReactNode;
  title: string;
  description: string;
}
export interface BuildingBlocksData {
  titleDesktop: {
    first: string;
    middle: string;
    end: string;
  };
  titleMobile: {
    first: string;
    middle: string;
    end: string;
  };

  cards: BuildingBlockCard[];
}
export interface ThreeEasyStepsItem {
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
}
export interface ThreeEasyStepsData {
  title: string;
  titleHighlight: string;
  steps: ThreeEasyStepsItem[];
}
export interface callToActionData {
  title: {
    first: string;
    second: string;
    third: string;
  };
  form?: boolean;

  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}
