/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'NaNoWriMo mid-month behind schedule',
  inputs: {
    goal: 50000,
    startDate: '2024-11-01',
    endDate: '2024-11-30',
    todayDate: '2024-11-10',
    currentWords: 15000,
    wordsPerMinute: 15,
  },
  outputs: {
    progressPercent: 30,
    wordsLeft: 35000,
    elapsedDays: 10,
    daysLeft: 20,
    averagePerDay: 1500,
    requiredDailyWordsDisplay: 1750,
    status: 'behind',
    statusLabel: 'Behind schedule',
  },
  prose:
    'With a 50,000-word goal from Nov 1–30 and 15,000 words by Nov 10, progress is 30% (behind schedule): 35,000 words left over 20 days requires 1,750 words per day.',
} as const;
