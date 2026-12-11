/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Military 1435 to standard time',
  inputs: {
    militaryTime: '1435',
  },
  outputs: {
    military: '1435',
    standard: '2:35 PM',
    twentyFour: '14:35',
  },
  prose:
    'Military time 1435 is 2:35 PM (14:35 in 24-hour format).',
} as const;
