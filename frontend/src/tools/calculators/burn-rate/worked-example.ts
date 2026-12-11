/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Cash burn from 100k to 60k over 4 months',
  inputs: {
    initialBalance: 100000,
    finalBalance: 60000,
    duration: 4,
    durationUnit: 'months' as const,
    runwayUnit: 'months' as const,
    currency: 'PKR' as const,
  },
  outputs: {
    burnRateMonthly: 10000,
    cashRunwayMonths: 6,
    burnRateDisplay: 'PKR\u00a010,000.00',
    cashRunwayDisplay: '6',
    durationMonths: 4,
  },
  prose:
    'Spending down from PKR 100,000 to PKR 60,000 over 4 months is a burn rate of PKR 10,000.00 per month, leaving about 6 months of runway.',
} as const;
