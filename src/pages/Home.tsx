import React from 'react';
import Hero from '../components/sections/Hero';
import Stats from '../components/sections/Stats';
import Services from '../components/sections/Services';
import Benefits from '../components/sections/Benefits';
import VisionMission from '../components/sections/VisionMission';
import FAQ from '../components/sections/FAQ';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <Benefits />
      <VisionMission />
      <FAQ />
    </>
  );
};

export default Home;
