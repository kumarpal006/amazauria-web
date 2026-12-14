import React from 'react';
import Navbar from './components/Navbar';
import HeroAndVision from './components/HeroAndVision';
import SolutionAndBuilder from './components/SolutionAndBuilder';
import ArchitectureAndMarket from './components/ArchitectureAndMarket';
import UnitEconomicsAndRoadmap from './components/UnitEconomicsAndRoadmap';
import EndToEndPlatform from './components/EndToEndPlatform';
import LoginAndItinerary from './components/LoginAndItinerary';
import GrowthAndSupport from './components/GrowthAndSupport';
import InvestorCTA from './components/InvestorCTA';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#141A16]">
      <Navbar />
      <main>
        <HeroAndVision />
        <SolutionAndBuilder />
        <ArchitectureAndMarket />
        <UnitEconomicsAndRoadmap />
        <EndToEndPlatform />
        <LoginAndItinerary />
        <GrowthAndSupport />
      </main>
      <InvestorCTA />
    </div>
  );
}
