import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { CURRENCIES, BILLING_CYCLES } from '../../../constants/pricingConfig';

const PricingContext = createContext(null);

export function PricingProvider({ children }) {
  const [currency, setCurrencyState] = useState(CURRENCIES.USD);
  const [billingCycle, setBillingCycleState] = useState(BILLING_CYCLES.MONTHLY);

  const setCurrency = useCallback((currCode) => {
    if (CURRENCIES[currCode]) {
      setCurrencyState(CURRENCIES[currCode]);
    }
  }, []);

  const setBillingCycle = useCallback((cycleId) => {
    const cycleKey = cycleId.toUpperCase();
    if (BILLING_CYCLES[cycleKey]) {
      setBillingCycleState(BILLING_CYCLES[cycleKey]);
    }
  }, []);

  const value = useMemo(() => ({
    currency,
    billingCycle,
    setCurrency,
    setBillingCycle
  }), [currency, billingCycle, setCurrency, setBillingCycle]);

  return (
    <PricingContext.Provider value={value}>
      {children}
    </PricingContext.Provider>
  );
}

export function usePricing() {
  const context = useContext(PricingContext);
  if (!context) {
    throw new Error('usePricing must be used within a PricingProvider');
  }
  return context;
}
