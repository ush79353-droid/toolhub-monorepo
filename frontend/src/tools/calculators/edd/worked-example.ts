/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'LMP vs ultrasound EDD comparison',
  inputs: {
    currentDate: '2026-04-01',
    lmpDate: '2026-01-01',
    cycleDays: 28,
    ultrasoundDate: '2026-03-01',
    ultrasoundWeeks: 8,
    ultrasoundDays: 0,
  },
  outputs: {
    lmpEddIso: '2026-10-08',
    ultrasoundEddIso: '2026-10-11',
    lmpAge: {
      totalDays: 90,
      weeks: 12,
      days: 6,
      label: '12 wks 6 days',
    },
    ultrasoundAge: {
      totalDays: 87,
      weeks: 12,
      days: 3,
      label: '12 wks 3 days',
    },
    differenceDays: -3,
    differenceLabel: 'LMP older by 3 days',
  },
  prose:
    'With LMP on 2026-01-01 (28-day cycle) and an 8w0d ultrasound on 2026-03-01, as of 2026-04-01 the LMP EDD is 2026-10-08 and the ultrasound EDD is 2026-10-11 (LMP older by 3 days).',
} as const;
