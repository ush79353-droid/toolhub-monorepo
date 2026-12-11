/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'KD and KDA from 10 kills and 5 deaths',
  inputs: {
    kills: 10,
    deaths: 5,
    assists: 0,
    targetKd: null,
  },
  outputs: {
    kdValue: 2,
    kdDisplay: '2.00',
    kdaValue: 2,
    kdaDisplay: '2.00',
    killDeathDifference: 5,
    totalContributions: 10,
    summaryText: 'KD 2.00 · KDA 2.00 · 10/5/0',
  },
  prose:
    'With 10 kills, 5 deaths, and 0 assists, KD is 2.00 and KDA is 2.00.',
} as const;
