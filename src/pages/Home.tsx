import React from 'react';
import Hero from '../components/Hero';
import CorePrinciples from '../components/CorePrinciples';
import DevelopmentAreas from '../components/DevelopmentAreas';
import Benefits from '../components/Benefits';
import CTA from '../components/CTA';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <CorePrinciples />
      <DevelopmentAreas />
      <Benefits />
      <CTA />
    </>
  );
};

export default Home;
