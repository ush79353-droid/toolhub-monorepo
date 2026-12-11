/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Positive HR software ROI',
  inputs: {
    investmentCost: 500000,
    grossBenefit: 750000,
  },
  outputs: {
    investmentCost: 500000,
    grossBenefit: 750000,
    netBenefit: 250000,
    roiPercentage: 50,
    benefitCostRatio: 1.5,
    formattedRoiPercentage: '50.00',
  },
  prose:
    'With an investment cost of 500,000 and gross benefit of 750,000, net benefit is 250,000 and ROI is 50.00% (benefit–cost ratio 1.5).',
} as const;
