import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import CustomCursor from './components/CustomCursor';
import EvolutionScene from './components/3d/EvolutionScene';
import Navbar from './components/Navbar';
import Preloader from './components/Preloader';
import Hero from './components/Hero';
import Origin from './components/Origin';
import Capabilities from './components/Capabilities';
import BodyOfWork from './components/BodyOfWork';
import Trajectory from './components/Trajectory';
import ClosingScene from './components/ClosingScene';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      if (totalHeight > 0) {
        setScrollProgress(currentScroll / totalHeight);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Custom Magnetic Follower Cursor */}
      <CustomCursor />

      {/* Studio Splash Preloader */}
      <AnimatePresence>
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {/* Glossy Chrome 3D Metallic Sculpture Canvas */}
      <EvolutionScene scrollProgress={scrollProgress} />

      {/* Foreground Studio Content Layer */}
      <div className="content-layer">
        <Navbar />
        <main id="main-content">
          <Hero />
          <Origin />
          <Capabilities />
          <BodyOfWork />
          <Trajectory />
          <ClosingScene />
        </main>
      </div>
    </>
  );
}
