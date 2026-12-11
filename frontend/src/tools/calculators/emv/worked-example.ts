/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Two-risk EMV total in PKR',
  inputs: {
    risks: [
      { impact: 10000, probability: 30, riskEmv: 3000 },
      { impact: 5000, probability: 20, riskEmv: 1000 },
    ],
    currency: 'PKR',
  },
  outputs: {
    totalEmv: 4000,
    currency: 'PKR',
    emvDisplay: '4,000.00',
    shareEmv: 'PKR\u00a04,000.00',
  },
  prose:
    'With a PKR 10,000 impact at 30% probability and a PKR 5,000 impact at 20% probability, the total EMV is PKR 4,000.00.',
} as const;
