/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '5-day Clomid course from Jan 1',
  inputs: {
    treatmentStart: '2026-01-01',
    durationDays: 5,
  },
  outputs: {
    treatmentStartIso: '2026-01-01',
    durationDays: 5,
    lastTreatmentIso: '2026-01-05',
    ovulationWindowStartIso: '2026-01-10',
    ovulationWindowEndIso: '2026-01-15',
    formattedOvulationField: '01/10/2026 – 01/15/2026',
    formattedLastTreatment: '01/05/2026',
    formattedWindow: '01/10/2026 – 01/15/2026',
  },
  prose:
    'A 5-day Clomid course starting 2026-01-01 ends on 01/05/2026, with an approximate ovulation window of 01/10/2026 – 01/15/2026.',
} as const;
