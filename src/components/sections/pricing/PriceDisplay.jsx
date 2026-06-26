import React from 'react';
import { usePricing } from './PricingContext';
import { calculatePrice } from '../../../utils/pricingCalc';

function PriceDisplay({ basePriceUSD }) {
  const { currency, billingCycle } = usePricing();
  const { pricePerMonth, totalBilled } = calculatePrice(basePriceUSD, currency, billingCycle);

  // Debug log to confirm when this updates
  console.log(`[RENDER] PriceDisplay for Base $${basePriceUSD} updated: ${currency.symbol}${pricePerMonth}/mo`);

  return (
    <div className="my-6">
      <div className="flex items-baseline gap-1">
        <span className="text-4xl md:text-5xl font-mono font-extrabold text-arctic-powder transition-all duration-300">
          {currency.symbol}{pricePerMonth.toLocaleString()}
        </span>
        <span className="text-mystic-mint/60 text-sm font-sans">/mo</span>
      </div>
      <div className="h-6 mt-1">
        {billingCycle.id === 'annual' ? (
          <span className="text-xs font-mono text-forsythia bg-forsythia/10 px-2 py-0.5 rounded-full border border-forsythia/10">
            Billed {currency.symbol}{totalBilled.toLocaleString()} / year
          </span>
        ) : (
          <span className="text-xs text-mystic-mint/40">
            Billed month-to-month
          </span>
        )}
      </div>
    </div>
  );
}

export default PriceDisplay;
