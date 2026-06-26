import React from 'react';
import { PricingProvider } from './PricingContext';
import PricingControls from './PricingControls';
import PricingCardsGrid from './PricingCardsGrid';

function Pricing() {
  // Console log to check initial load render count
  console.log('[RENDER] Pricing section parent container rendered (should only run once on load)');

  return (
    <PricingProvider>
      <section 
        id="pricing" 
        className="py-20 md:py-32 relative scroll-mt-20 border-t border-glass-border bg-oceanic-noir/40"
      >
        {/* Background ambient glow spots inside section */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] glow-spot-teal -z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-8 relative">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-forsythia/25 bg-forsythia/5 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-forsythia animate-pulse" />
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-forsythia">
                Elastic Subscriptions
              </span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-mono font-bold tracking-tight text-white mb-4">
              Pricing Designed for Unlimited Scale
            </h2>
            
            <p className="text-mystic-mint/70 text-base md:text-lg font-sans max-w-2xl mx-auto leading-relaxed">
              Calculate costs based on your billing cycle and location. Changes update local modules instantly with zero page layout shift.
            </p>
            
            <PricingControls />
          </div>

          <PricingCardsGrid />

          {/* Pricing Guarantee / Trust Note */}
          <div className="mt-16 text-center">
            <p className="text-xs font-mono text-mystic-mint/45 flex flex-col sm:flex-row items-center justify-center gap-2">
              <span>All payments processed securely.</span>
              <span className="hidden sm:inline" aria-hidden="true">•</span>
              <span>Cancel or adjust plans instantly via developer dashboard.</span>
              <span className="hidden sm:inline" aria-hidden="true">•</span>
              <span>Need custom scale? Speak to an automation architect.</span>
            </p>
          </div>
        </div>
      </section>
    </PricingProvider>
  );
}

export default React.memo(Pricing);
