/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Week-over-week growth from 1,000 to 1,200',
  inputs: {
    initialWeek: 1000,
    followingWeek: 1200,
  },
  outputs: {
    wowGrowthPercent: 20,
    formattedWowGrowth: '+20',
  },
  prose:
    'When the initial week is 1,000 and the following week is 1,200, week-over-week growth is +20% (+20).',
} as const;