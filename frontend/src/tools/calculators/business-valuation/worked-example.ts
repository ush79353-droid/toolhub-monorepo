/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'DCF annuity with zero discount rate',
  inputs: {
    method: 'dcf' as const,
    currency: 'PKR' as const,
    cashFlow: 100,
    cashFlowScale: 'thousand' as const,
    projectionYears: 5,
    discountRatePercent: 0,
  },
  outputs: {
    method: 'dcf' as const,
    currency: 'PKR' as const,
    value: 500000,
    valueDisplay: 'PKR 500,000.00',
  },
  prose:
    'A level cash flow of 100 thousand for 5 years at a 0% discount rate values the business at PKR 500,000.00.',
} as const;
