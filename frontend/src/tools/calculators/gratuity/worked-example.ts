/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Gratuity for 10 years at salary 50,000',
  inputs: {
    salary: 50000,
    years: 10,
    months: 0,
  },
  outputs: {
    eligibleYears: 10,
    totalServiceMonths: 120,
    qualifies: true,
    gratuity: 288461.53846153844,
  },
  prose:
    'A final salary of 50000 with 10 years of service qualifies for gratuity of 288461.53846153844.',
} as const;
