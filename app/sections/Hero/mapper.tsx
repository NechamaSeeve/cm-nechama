import React from 'react';
import { HeroData } from '../../types/mainSections';
import Hero from './Hero';
export const mapHero = (props: HeroData) => <Hero {...props} />;
