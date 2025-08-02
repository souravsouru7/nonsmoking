import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MissionSection from './components/MissionSection';
import ProgramsSection from './components/ProgramsSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Navbar />
      <HeroSection />
      <MissionSection />
      <ProgramsSection />
      <Footer />
    </div>
  );
}

export default App;
