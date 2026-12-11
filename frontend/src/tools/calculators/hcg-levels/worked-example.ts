/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Serial β-hCG doubling from 100 to 200 over 2 days',
  inputs: {
    first: 100,
    second: 200,
    elapsedDays: 2,
    doublingTimeUnit: 'days' as const,
  },
  outputs: {
    difference: 100,
    percentageChange: 100,
    doublingTimeDays: 2,
    doublingTimeDisplay: 2,
    oneDayIncreasePct: 41.42135623730952,
    twoDayIncreasePct: 100,
    formattedDifference: '100',
    formattedPercentageChange: '100',
    formattedDoublingTime: '2',
    formattedOneDayIncrease: '41.42',
    formattedTwoDayIncrease: '100',
    trend: 'rising' as const,
  },
  prose:
    'When β-hCG rises from 100 to 200 mIU/mL over 2 days, the change is +100%, the doubling time is 2 days, and the standardized 1-day increase is about 41.42%.',
} as const;
