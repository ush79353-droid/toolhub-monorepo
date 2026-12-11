/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Debt-to-asset ratio from long-term and short-term debt',
  inputs: {
    longTermDebt: 50000,
    shortTermDebt: 20000,
    totalAssets: 200000,
  },
  outputs: {
    totalDebt: 70000,
    debtToAssetsRatioPercent: 35,
    formattedRatioPercent: '35',
  },
  prose:
    'With long-term debt of 50,000 and short-term debt of 20,000 against total assets of 200,000, total debt is 70,000 and the debt-to-asset ratio is 35%.',
} as const;
