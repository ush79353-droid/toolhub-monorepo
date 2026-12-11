/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Save $3,600 over 365 days',
  inputs: {
    categoryId: 'finance' as const,
    name: 'Save 3600',
    description: '',
    startValue: 0,
    targetValue: 3600,
    currentValue: 0,
    unit: 'USD',
    startDateIso: '2025-01-01',
    endDateIso: '2026-01-01',
    planningMode: 'monthly' as const,
  },
  outputs: {
    goalDifference: 3600,
    remainingAmount: 3600,
    remainingDays: 365,
    remainingWeeks: 52.143,
    remainingMonths: 11.992,
    dailyTarget: 9.863,
    weeklyTarget: 69.041,
    monthlyTarget: 300.21,
    progressPercent: 0,
  },
  prose:
    'Saving $3,600 from Jan 1 2025 to Jan 1 2026 (365 days, 0% complete) needs about $9.863 per day, $69.041 per week, or $300.21 per month.',
} as const;
