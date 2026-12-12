/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '28-day cycle from LMP 2026-01-01',
  inputs: {
    lastPeriodIso: '2026-01-01',
    cycleDays: 28,
    periodDays: 6,
  },
  outputs: {
    nextPeriodStartIso: '2026-01-29',
    nextPeriodEndIso: '2026-02-03',
    primaryOvulationIso: '2026-01-14',
    primaryFertileStartIso: '2026-01-09',
    primaryFertileEndIso: '2026-01-14',
    formattedPrimaryOvulation: '01/14/2026',
  },
  prose:
    'With LMP 2026-01-01, a 28-day cycle, and 6 bleeding days, the next period is 2026-01-29 to 2026-02-03, ovulation is 2026-01-14, and the fertile window is 2026-01-09 to 2026-01-14.',
} as const;
