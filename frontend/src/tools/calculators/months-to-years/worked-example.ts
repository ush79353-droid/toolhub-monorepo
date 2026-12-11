/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Normalize years and months into total duration',
  inputs: {
    source: 'yearsMonths' as const,
    yearsPart: 2,
    monthsPart: 15,
  },
  outputs: {
    months: 39,
    years: 3.25,
    yearsPart: 3,
    monthsPart: 3,
    mixedLabel: '3 yr 3 mo',
    explanation: '3 yr 3 mo → 39 mo = 3.25 yr',
  },
  prose:
    'Entering 2 years and 15 months normalizes to 3 years and 3 months (39 months total, or 3.25 years).',
} as const;
