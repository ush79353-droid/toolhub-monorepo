/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '28-day cycle from LMP 2026-01-01',
  inputs: {
    lastPeriodIso: '2026-01-01',
    cycleLengthDays: 28,
    cycleDurationDays: '28',
  },
  outputs: {
    cycleLengthDays: 28,
    ovulationIso: '2026-01-14',
    fertileStartIso: '2026-01-09',
    fertileEndIso: '2026-01-14',
    dueDateIso: '2026-10-07',
    formattedOvulation: '01/14/2026',
    formattedFertileStart: '01/09/2026',
    formattedFertileEnd: '01/14/2026',
    formattedDueDate: 'Wednesday, October 7, 2026',
  },
  prose:
    'With LMP 2026-01-01 and a 28-day cycle, ovulation is 2026-01-14, the fertile window is 2026-01-09 to 2026-01-14, and the estimated due date is 2026-10-07.',
} as const;
