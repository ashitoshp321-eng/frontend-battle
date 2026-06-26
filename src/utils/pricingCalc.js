/**
 * Calculate dynamic price based on base price, regional multiplier, and discount.
 * 
 * @param {number} basePriceUSD - The standard price of the tier in USD.
 * @param {object} currency - The selected currency configuration (with multiplier).
 * @param {object} billingCycle - The selected billing cycle (monthly vs annual with discount).
 * @returns {object} Calculated prices (pricePerMonth, totalBilled).
 */
export function calculatePrice(basePriceUSD, currency, billingCycle) {
  const multiplier = currency?.multiplier ?? 1.0;
  const discount = billingCycle?.discount ?? 0;
  const months = billingCycle?.months ?? 1;

  // Compute price per month with discount factor applied
  const monthlyPrice = basePriceUSD * multiplier * (1 - discount);

  // Return integer amounts for clean SaaS pricing presentation
  return {
    pricePerMonth: Math.round(monthlyPrice),
    totalBilled: Math.round(monthlyPrice * months)
  };
}
