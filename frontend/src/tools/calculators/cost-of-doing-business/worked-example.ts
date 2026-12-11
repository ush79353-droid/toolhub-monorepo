/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Annual cost over 240 billable days',
  inputs: {
    totalAnnualCost: 1_200_000,
    billableDays: 240,
    currency: 'PKR' as const,
  },
  outputs: {
    costPerBillableDay: 5000,
    costDisplay: '5,000.00',
    shareCost: 'PKR\u00a05,000.00',
  },
  prose:
    'An annual cost of PKR 1,200,000 over 240 billable days is a cost of doing business of PKR 5,000.00 per billable day.',
} as const;
