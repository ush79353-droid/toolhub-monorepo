/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Years between July 1, 2022 and January 1, 2025',
  inputs: {
    fromDateIso: '2022-07-01',
    toDateIso: '2025-01-01',
    includeEndDate: false,
  },
  outputs: {
    totalDays: 915,
    decimalYears: 2.5051334702258727,
    decimalYearsDisplay: '2.5051',
    completedYears: 2,
    completedMonths: 30,
    primaryLabel: '2.5051 yrs',
  },
  prose:
    'From July 1, 2022 to January 1, 2025 (end date excluded) spans 915 calendar days, about 2.5051 decimal years (2 completed calendar years).',
} as const;