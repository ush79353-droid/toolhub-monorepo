/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Municipal demand for 1000 people',
  inputs: {
    population: 1000,
    waterPerCapitaLPerDay: 225,
    allowanceFactor: 1.1,
    maxDayRatio: 1.4,
    peakHourRatio: 2.3,
  },
  outputs: {
    averageLPerDay: 247500,
    maximumLPerDay: 346500,
    peakLPerSec: 6.5885,
  },
  prose:
    'For 1000 people at 225 L/capita-day with a 1.1 allowance factor, average demand is 247500 L/day, maximum day 346500 L/day, and peak flow about 6.5885 L/s.',
} as const;