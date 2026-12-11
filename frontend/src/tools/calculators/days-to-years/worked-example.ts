/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 1000 days to average Gregorian years',
  inputs: {
    source: 'days' as const,
    value: 1000,
  },
  outputs: {
    days: 1000,
    years: 2.7379070069885074,
    explanation: '1000 days = 2.737907006989 yr (avg Gregorian)',
  },
  prose:
    '1000 days equals about 2.737907006989 average Gregorian years (1000 ÷ 365.2425).',
} as const;
