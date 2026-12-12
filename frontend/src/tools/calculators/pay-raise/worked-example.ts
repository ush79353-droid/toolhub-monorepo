/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10% raise on 2,080,000 annual pay',
  inputs: {
    hoursPerWeek: 40,
    beforeAnnual: 2080000,
    mode: 'percentage' as const,
    raisePercent: 10,
  },
  outputs: {
    raiseAnnual: 208000,
    afterAnnual: 2288000,
    afterHourly: 1100,
    raisePercentage: 10,
  },
  prose:
    'A 10% raise on an annual salary of 2080000 (40 hours/week) adds 208000 per year, bringing pay to 2288000 annually or 1100 hourly.',
} as const;
