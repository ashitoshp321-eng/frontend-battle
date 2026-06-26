import React from 'react';
import PriceDisplay from './PriceDisplay';

const PricingCard = React.memo(({ name, description, features, basePriceUSD, cta, highlight }) => {
  // Console log to verify render lifecycle
  console.log(`[RENDER] PricingCard [${name}] rendered (should only run once on load)`);

  return (
    <article 
      className={`relative flex flex-col justify-between p-8 rounded-2xl glass-panel transition-all duration-300 transform hover:-translate-y-2 group ${
        highlight 
          ? 'border-2 border-forsythia bg-oceanic-noir-light/30 shadow-[0_0_35px_rgba(255,200,1,0.1)]' 
          : 'border border-glass-border hover:border-mystic-mint/30'
      }`}
    >
      {highlight && (
        <span className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 bg-forsythia text-oceanic-noir font-mono text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
          Recommended
        </span>
      )}
      
      <div>
        <h3 className="text-xl font-mono font-bold text-white group-hover:text-forsythia transition-colors duration-200">
          {name}
        </h3>
        <p className="mt-2 text-sm text-mystic-mint/70 min-h-[48px] font-sans leading-relaxed">
          {description}
        </p>
        
        <PriceDisplay basePriceUSD={basePriceUSD} />
        
        <div className="border-t border-glass-border my-6" aria-hidden="true" />
        
        <ul className="space-y-3.5" role="list">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm text-mystic-mint/80 font-sans leading-snug">
              <svg 
                className={`w-4 h-4 mt-0.5 shrink-0 ${highlight ? 'text-forsythia' : 'text-mystic-mint'}`} 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
      
      <div className="mt-8">
        <button
          type="button"
          className={`w-full py-3.5 px-6 rounded-xl font-mono text-sm font-semibold transition-all duration-200 btn-premium ${
            highlight
              ? 'bg-forsythia text-oceanic-noir hover:bg-white hover:scale-[1.02] shadow-lg shadow-forsythia/10 active:scale-[0.98]'
              : 'border border-mystic-mint/20 text-mystic-mint hover:border-white hover:bg-white/5 active:bg-white/10'
          }`}
        >
          {cta}
        </button>
      </div>
    </article>
  );
});

PricingCard.displayName = 'PricingCard';

export default PricingCard;
