/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Percentage points from 20% to 25%',
  inputs: {
    mode: 'points' as const,
    precision: 2 as const,
    p1: 20,
    p2: 25,
  },
  outputs: {
    primary: 5,
    formattedPrimary: '+5.00',
    relativeChange: 25,
    formattedRelative: '+25.00',
    basisPoints: 500,
  },
  prose:
    'A move from 20% to 25% is a +5.00 percentage point increase (+25.00% relative change, +500.00 bps).',
} as const;
