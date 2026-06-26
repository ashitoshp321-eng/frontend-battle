import React from 'react';
import { FEATURES_DATA } from './BentoGrid';

function Accordion({ activeIndex, setActiveIndex }) {
  return (
    <div className="space-y-4">
      {FEATURES_DATA.map((feat, idx) => {
        const isActive = activeIndex === idx;
        return (
          <div 
            key={feat.id} 
            className={`rounded-xl glass-panel p-4 transition-all duration-300 ${
              isActive 
                ? 'border-forsythia/55 bg-oceanic-noir-light/15' 
                : 'border-glass-border'
            }`}
          >
            {/* Accordion Header */}
            <button
              id={`btn-${feat.id}`}
              type="button"
              onClick={() => setActiveIndex(isActive ? -1 : idx)}
              aria-expanded={isActive}
              aria-controls={`panel-${feat.id}`}
              className="w-full flex items-center justify-between gap-3 text-left focus-visible:outline-2 focus-visible:outline-forsythia"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg transition-colors duration-200 ${
                  isActive 
                    ? 'bg-forsythia/15 text-forsythia' 
                    : 'bg-oceanic-noir-dark text-mystic-mint'
                }`}>
                  {feat.icon}
                </div>
                <h3 className="font-mono font-bold text-base text-white">
                  {feat.title}
                </h3>
              </div>
              <svg 
                className={`w-5 h-5 text-mystic-mint/60 transition-transform duration-300 ${
                  isActive ? 'rotate-180 text-forsythia' : ''
                }`} 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Accordion Content Panel (Using CSS Grid template-rows for smooth height animation) */}
            <div
              id={`panel-${feat.id}`}
              role="region"
              aria-labelledby={`btn-${feat.id}`}
              className={`grid transition-all duration-300 ease-in-out ${
                isActive ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-sm text-mystic-mint/80 font-sans leading-relaxed mb-4">
                  {feat.description}
                </p>
                <div className="mt-2">
                  {feat.visual}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Accordion;
