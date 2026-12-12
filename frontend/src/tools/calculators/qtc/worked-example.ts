/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Bazett QTc at 60 bpm',
  inputs: {
    qtMs: 400,
    rrSec: 1,
    heartRateBpm: 60,
  },
  outputs: {
    bazettMs: 400,
    formattedBazett: '400',
  },
  prose:
    'A QT of 400 ms at heart rate 60 bpm (RR 1 s) gives Bazett QTc = 400 ms.',
} as const;
