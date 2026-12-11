/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '6-month-old, 7 kg, one week',
  inputs: {
    age: 6,
    ageUnit: 'months' as const,
    period: 7,
    periodUnit: 'days' as const,
    availableDiapers: 10,
    babyWeight: 7,
    weightUnit: 'kg' as const,
    diaperSize: 'auto' as const,
    diapersPerBox: 40,
    costPerBox: 1500,
    currency: 'USD' as const,
    dailyUsageOverride: null,
  },
  outputs: {
    recommendedDiaperSize: 'size-3',
    estimatedDailyUsage: 7,
    totalEstimatedDiapers: 49,
    additionalDiapersRequired: 39,
    boxesRequired: 1,
    estimatedTotalCost: 1500,
    formattedTotalCost: '$1,500.00',
    primaryLabel: '39 more · 1 box',
  },
  prose:
    'A 6-month-old weighing 7 kg needs about 49 diapers over 7 days (size 3); with 10 on hand that is 39 more, or 1 box at $1,500.00.',
} as const;
