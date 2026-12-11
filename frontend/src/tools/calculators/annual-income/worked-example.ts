/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Annual income from hourly wage with tax',
  inputs: {
    hourlyWage: 500,
    hoursPerWeek: 40,
    weeksPerYear: 52,
    taxPercent: 12,
  },
  outputs: {
    annualIncome: 1040000,
    netHourly: 440,
    netAnnual: 915200,
  },
  prose:
    'At 500 per hour for 40 hours a week over 52 weeks with 12% tax, annual income is 1,040,000, net hourly is 440, and net annual is 915,200.',
} as const;
