/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'NIOSH REL at 91 dBA',
  inputs: {
    levelDba: '91',
  },
  outputs: {
    levelDba: 91,
    hours: 2,
    hoursPart: 2,
    minutesPart: 0,
    secondsPart: 0,
    formattedDuration: '2 hours',
  },
  prose:
    'At 91 dBA, the NIOSH recommended exposure limit is 2 hours.',
} as const;
