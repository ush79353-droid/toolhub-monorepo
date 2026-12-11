/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '12-month expert vs fresher hiring cost',
  inputs: {
    currency: 'PKR' as const,
    expertWages: 100000,
    expertHiring: 50000,
    expertTenure: 12,
    fresherWages: 50000,
    fresherHiring: 20000,
    fresherTraining: 100000,
    fresherTrainingMonths: 6,
    fresherTenure: 12,
  },
  outputs: {
    expertTotal: 1250000,
    fresherTotal: 720000,
    absoluteDifference: 530000,
    percentageDifference: 73.61111111111111,
    higherCost: 'expert' as const,
    comparisonMessage:
      'Based on the entered costs and employment duration, hiring an expert costs PKR\u00A0530,000.00 more than hiring a fresher.',
  },
  prose:
    'Over 12 months, an expert at 100,000/mo plus 50,000 hiring costs 1,250,000 total versus a fresher at 50,000/mo plus 20,000 hiring and 100,000 training at 720,000 — the expert costs 530,000 more (73.61111111111111% of the lower total).',
} as const;
