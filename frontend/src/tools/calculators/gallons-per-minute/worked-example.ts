/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '30 gallons in 60 seconds to GPM',
  inputs: {
    volumeGal: 30,
    timeSec: 60,
  },
  outputs: {
    volumeGal: 30,
    timeSec: 60,
    flowGpm: 30,
    solvedField: 'flowGpm',
    interpretation: '30 US gal/min from 30 gal in 60 s.',
  },
  prose:
    'Moving 30 US gallons in 60 seconds is a flow rate of 30 US gal/min.',
} as const;
