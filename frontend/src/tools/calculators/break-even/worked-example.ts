/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Break-even at PKR 100 / 60 / 2000',
  inputs: {
    revenuePerUnit: 100,
    costPerUnit: 60,
    fixedCosts: 2000,
    currency: 'PKR' as const,
  },
  outputs: {
    contributionPerUnit: 40,
    marginPercent: 40,
    markupPercent: 66.66666666666666,
    unitsToSell: 50,
    breakEvenRevenue: 5000,
    breakEvenDefined: true,
    formattedMargin: '40',
    formattedMarkup: '66.67',
    formattedUnits: '50',
  },
  prose:
    'At PKR 100 revenue and PKR 60 cost per unit with PKR 2,000 fixed costs, contribution is 40, margin 40%, markup 66.67%, and break-even is 50 units (PKR 5,000 revenue).',
} as const;
