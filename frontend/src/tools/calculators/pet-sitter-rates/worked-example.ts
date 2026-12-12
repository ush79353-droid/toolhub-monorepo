/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2,000 PKR for 4 hours × 5 days',
  inputs: {
    hoursSitting: 4,
    daysOfCare: 5,
    petSittingCost: 2000,
  },
  outputs: {
    petSittingRate: 100,
    interpretation: 'Pet sitting rate ≈ 100 PKR/h.',
  },
  prose:
    'A total cost of 2,000 PKR for 4 hours of sitting across 5 days of care is a pet sitting rate of 100 PKR/h.',
} as const;
