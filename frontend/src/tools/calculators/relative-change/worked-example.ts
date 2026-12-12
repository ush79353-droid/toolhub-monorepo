/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Relative change from 7 to 15',
  inputs: {
    initial: 7,
    final: 15,
    precision: 4 as const,
  },
  outputs: {
    relativeChange: 1.1428571428571428,
    relativeChangePercent: 114.28571428571428,
    absoluteDifference: 8,
    direction: 'increase',
    formattedRelative: '1.1429',
    formattedPercent: '114.2857',
    formattedAbsolute: '8.0000',
  },
  prose:
    'A value rising from 7 to 15 is a relative increase of 1.1429 (114.2857%).',
} as const;
