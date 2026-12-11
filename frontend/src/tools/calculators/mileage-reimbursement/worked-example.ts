/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2026 H1 IRS standard mileage deduction',
  inputs: {
    periodId: '2026-h1' as const,
    businessDistance: 100,
    businessUnit: 'mi' as const,
    medicalDistance: 50,
    medicalUnit: 'mi' as const,
    charityDistance: 25,
    charityUnit: 'mi' as const,
  },
  outputs: {
    businessRatePerMile: 0.725,
    medicalRatePerMile: 0.205,
    charityRatePerMile: 0.14,
    businessMiles: 100,
    medicalMiles: 50,
    charityMiles: 25,
    businessAmount: 72.5,
    medicalAmount: 10.25,
    charityAmount: 3.5,
    totalDeduction: 86.25,
    periodLabel: '2026 (Jan 1 – Jun 30)',
  },
  prose:
    'For 2026 H1 rates, 100 business miles, 50 medical miles, and 25 charity miles total $86.25 ($72.50 + $10.25 + $3.50).',
} as const;
