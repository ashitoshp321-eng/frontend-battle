import React, { useState } from 'react';
import BentoGrid from './BentoGrid';
import Accordion from './Accordion';

function Features() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Debug render confirmation
  console.log(`[RENDER] Features container rendered (Active Feature Index: ${activeIndex})`);

  return (
    <section 
      id="features" 
      className="py-20 md:py-32 relative scroll-mt-20 border-t border-glass-border"
    >
      {/* Background visual decor */}
      <div className="absolute right-0 top-1/3 w-[500px] h-[500px] glow-spot-saffron -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-deep-saffron/25 bg-deep-saffron/5 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-deep-saffron" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-deep-saffron">
              Core Capabilities
            </span>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-mono font-bold tracking-tight text-white mb-4">
            Engineered for Scale. Built for Autonomous Speed.
          </h2>
          
          <p className="text-mystic-mint/70 text-base md:text-lg font-sans max-w-2xl leading-relaxed">
            Data automation is broken. We rebuilt it with a secure, sub-millisecond AI execution pipeline that monitors, structures, and fixes data flow autonomously.
          </p>
        </div>

        {/* Responsive Layout Toggle via CSS: Bento Grid for desktop, Accordion for mobile */}
        <div className="hidden md:block">
          <BentoGrid activeIndex={activeIndex} setActiveIndex={setActiveIndex} />
        </div>
        
        <div className="block md:hidden">
          <Accordion activeIndex={activeIndex} setActiveIndex={setActiveIndex} />
        </div>
      </div>
    </section>
  );
}

export default React.memo(Features);
