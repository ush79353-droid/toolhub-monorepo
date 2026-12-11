/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Indexed home value from purchase price',
  inputs: {
    purchasePrice: 300000,
    purchaseIndex: 150,
    valuationIndex: 225,
  },
  outputs: {
    estimatedHomeValue: 450000,
    nominalDollarChange: 150000,
    nominalPercentageChange: 50,
    formattedEstimatedHomeValue: '$450,000',
    formattedNominalDollarChange: '$150,000',
    formattedNominalPercentageChange: '+50.00%',
  },
  prose:
    'A $300,000 purchase with a home index rise from 150 to 225 indexes to an estimated home value of $450,000 (+$150,000, +50.00%).',
} as const;
