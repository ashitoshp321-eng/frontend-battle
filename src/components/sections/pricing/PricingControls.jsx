import React from 'react';
import { usePricing } from './PricingContext';
import { CURRENCIES, BILLING_CYCLES } from '../../../constants/pricingConfig';

function PricingControls() {
  const { currency, billingCycle, setCurrency, setBillingCycle } = usePricing();

  // Console log to verify render cycles
  console.log('[RENDER] PricingControls rendered (runs when toggle or currency state changes)');

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-8 mb-12">
      {/* Billing Cycle Toggle Pill */}
      <div 
        className="relative flex items-center p-1 rounded-full bg-oceanic-noir-dark border border-glass-border shadow-inner"
        role="group"
        aria-label="Billing cycle selector"
      >
        {/* Animated Slide Background */}
        <div 
          className="absolute top-1 bottom-1 rounded-full bg-nocturnal-expedition border border-mystic-mint/10 shadow-sm transition-all duration-300 ease-out"
          style={{
            left: billingCycle.id === 'monthly' ? '4px' : 'calc(50% + 2px)',
            width: 'calc(50% - 6px)'
          }}
        />

        <button
          type="button"
          onClick={() => setBillingCycle('monthly')}
          aria-pressed={billingCycle.id === 'monthly'}
          className={`relative z-10 px-6 py-2 rounded-full font-mono text-xs font-semibold tracking-wide uppercase transition-colors duration-200 ${
            billingCycle.id === 'monthly' ? 'text-white' : 'text-mystic-mint/60 hover:text-mystic-mint'
          }`}
        >
          {BILLING_CYCLES.MONTHLY.label}
        </button>

        <button
          type="button"
          onClick={() => setBillingCycle('annual')}
          aria-pressed={billingCycle.id === 'annual'}
          className={`relative z-10 px-6 py-2 rounded-full font-mono text-xs font-semibold tracking-wide uppercase transition-colors duration-200 flex items-center gap-1.5 ${
            billingCycle.id === 'annual' ? 'text-white' : 'text-mystic-mint/60 hover:text-mystic-mint'
          }`}
        >
          <span>{BILLING_CYCLES.ANNUAL.label}</span>
          <span className="bg-forsythia text-oceanic-noir text-[9px] font-bold px-1.5 py-0.5 rounded-md font-sans">
            -20%
          </span>
        </button>
      </div>

      {/* Currency Switcher Segments */}
      <div 
        className="relative flex items-center p-1 rounded-full bg-oceanic-noir-dark border border-glass-border shadow-inner"
        role="group"
        aria-label="Currency selector"
      >
        {/* Animated Slide Background for Currency (3 options) */}
        <div 
          className="absolute top-1 bottom-1 rounded-full bg-nocturnal-expedition border border-mystic-mint/10 shadow-sm transition-all duration-300 ease-out"
          style={{
            left: 
              currency.code === 'USD' 
                ? '4px' 
                : currency.code === 'EUR' 
                  ? 'calc(33.333% + 2px)' 
                  : 'calc(66.666% + 1px)',
            width: 'calc(33.333% - 6px)'
          }}
        />

        {Object.values(CURRENCIES).map((curr) => (
          <button
            key={curr.code}
            type="button"
            onClick={() => setCurrency(curr.code)}
            aria-pressed={currency.code === curr.code}
            className={`relative z-10 px-5 py-2 rounded-full font-mono text-xs font-bold transition-colors duration-200 ${
              currency.code === curr.code ? 'text-white' : 'text-mystic-mint/60 hover:text-mystic-mint'
            }`}
          >
            {curr.code}
          </button>
        ))}
      </div>
    </div>
  );
}

export default PricingControls;
