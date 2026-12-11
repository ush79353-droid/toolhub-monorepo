/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1,000 clicks at PKR 20 CPC → 50 conversions',
  inputs: {
    numberOfClicks: 1000,
    averageCpc: 20,
    totalConversions: 50,
    currency: 'PKR',
  },
  outputs: {
    totalAdSpend: 20000,
    cpa: 400,
    adSpendDisplay: '20,000.00',
    cpaDisplay: '400.00',
  },
  prose:
    'With 1,000 clicks at an average CPC of PKR 20 and 50 conversions, total ad spend is PKR 20,000.00 and CPA is PKR 400.00.',
} as const;
