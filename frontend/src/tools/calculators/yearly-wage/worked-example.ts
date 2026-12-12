/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Yearly wage from hourly pay with 12% tax',
  inputs: {
    hourlyWage: 500,
    hoursPerWeek: 40,
    weeksPerYear: 52,
    taxPercent: 12,
  },
  outputs: {
    yearlyWage: 1_040_000,
    netHourly: 440,
    netYearly: 915_200,
  },
  prose:
    'At $500/hour for 40 hours per week over 52 weeks with 12% tax, gross yearly wage is $1,040,000 and net yearly wage is $915,200 ($440/hour after tax).',
} as const;