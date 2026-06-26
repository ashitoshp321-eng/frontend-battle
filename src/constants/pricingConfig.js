export const CURRENCIES = {
  USD: { code: 'USD', symbol: '$', multiplier: 1.0, label: 'USD ($)' },
  EUR: { code: 'EUR', symbol: '€', multiplier: 0.92, label: 'EUR (€)' },
  INR: { code: 'INR', symbol: '₹', multiplier: 83.0, label: 'INR (₹)' }
};

export const BILLING_CYCLES = {
  MONTHLY: { id: 'monthly', label: 'Monthly', months: 1, discount: 0 },
  ANNUAL: { id: 'annual', label: 'Annually', months: 12, discount: 0.20 }
};

export const PRICING_TIERS = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'Essential data automations for small teams and fast-growing projects.',
    basePriceUSD: 29,
    features: [
      'Up to 10,000 runs / month',
      '2 active data pipelines',
      'Standard AI schema builder',
      'Email support (24hr SLA)',
      'Basic error logging & alerts'
    ],
    cta: 'Start with Starter',
    highlight: false
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'Advanced intelligence and scale for professional operations and high-volume systems.',
    basePriceUSD: 99,
    features: [
      'Up to 100,000 runs / month',
      '10 active data pipelines',
      'Advanced semantic data parser',
      'Priority Support (2hr SLA)',
      'Deep historical observability logs',
      'Custom webhook triggers',
      'SOC-2 compliant isolation'
    ],
    cta: 'Scale with Professional',
    highlight: true
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'Custom pipelines, dedicated models, and maximum compliance for scale operations.',
    basePriceUSD: 299,
    features: [
      'Unlimited runs / month',
      'Unlimited active data pipelines',
      'Dedicated self-healing models',
      '24/7 dedicated Slack & phone support',
      'Custom LLM model fine-tuning support',
      'SSO / SAML authentication',
      'Custom SLAs and compliance audits'
    ],
    cta: 'Contact Enterprise',
    highlight: false
  }
];
