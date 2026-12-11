/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Preterm adjusted age at 32 weeks GA',
  inputs: {
    currentDate: '2026-03-26',
    birthDate: '2026-01-01',
    method: 'gestational' as const,
    gestationalWeeks: 32,
    gestationalDays: 0,
    dueDate: '',
  },
  outputs: {
    chronologicalDays: 84,
    daysEarly: 56,
    adjustedDays: 28,
    adjustedWeeks: 4,
    adjustedDaysRemainder: 0,
    dueDateIso: '2026-02-26',
    formattedAdjusted: '4 wks · 0 days',
  },
  prose:
    'A baby born at 32 weeks GA on 2026-01-01, assessed on 2026-03-26 (84 days chronological), is 56 days early and has an adjusted age of 4 weeks (28 days).',
} as const;
