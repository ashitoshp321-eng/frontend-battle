import React from 'react';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/hero/Hero';
import Features from './components/sections/features/Features';
import Pricing from './components/sections/pricing/Pricing';
import Testimonials from './components/sections/testimonials/Testimonials';
import FAQ from './components/sections/faq/FAQ';
import Footer from './components/layout/Footer';

function App() {
  console.log('[RENDER] App root container rendered (should only run once on load)');

  return (
    <div className="min-h-screen bg-[#172B36] text-[#F1F6F4] font-sans selection:bg-[#FFC801] selection:text-[#172B36] relative overflow-hidden">
      
      {/* Universal Page glow overlays */}
      <div className="absolute top-0 left-0 w-full h-[900px] glow-spot-teal -z-10 pointer-events-none" aria-hidden="true" />
      <div className="absolute top-[1600px] right-0 w-[600px] h-[600px] glow-spot-saffron -z-10 pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-[1000px] left-0 w-[500px] h-[500px] glow-spot-yellow -z-10 pointer-events-none" aria-hidden="true" />

      {/* Skip to Content button for screen reader accessibility */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-forsythia focus:text-oceanic-noir focus:font-mono focus:text-xs focus:font-bold focus:rounded-lg focus:outline-none"
      >
        Skip to main content
      </a>

      {/* Global Navbar */}
      <Navbar />

      {/* Main Sections */}
      <main id="main-content" className="relative z-10">
        <Hero />
        <Features />
        <Pricing />
        <Testimonials />
        <FAQ />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}

export default App;
