/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One full calendar year of age',
  inputs: {
    dateOfBirth: '2024-01-15',
    currentDate: '2025-01-15',
  },
  outputs: {
    totalDays: 366,
    totalMonths: 12,
    completedYears: 1,
    remainingMonths: 0,
    remainingDays: 0,
    decimalYears: 1.0020739645577939,
    birthDateLabel: 'January 15, 2024',
    currentDateLabel: 'January 15, 2025',
    exactAgeLabel: '1 year, 0 months, 0 days',
    primaryLabel: '1 year',
    ageLabel: '1 year',
  },
  prose:
    'Born on January 15, 2024, by January 15, 2025 you are exactly 1 year old (366 elapsed days).',
} as const;
