import React from 'react';
import { PRICING_TIERS } from '../../../constants/pricingConfig';
import PricingCard from './PricingCard';

function PricingCardsGrid() {
  // Console log to verify render cycles
  console.log('[RENDER] PricingCardsGrid rendered (should only run once on load)');

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mt-12">
      {PRICING_TIERS.map((tier) => (
        <PricingCard
          key={tier.id}
          name={tier.name}
          description={tier.description}
          features={tier.features}
          basePriceUSD={tier.basePriceUSD}
          cta={tier.cta}
          highlight={tier.highlight}
        />
      ))}
    </div>
  );
}

export default React.memo(PricingCardsGrid);
