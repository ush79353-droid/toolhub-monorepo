/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '28-day cycle from last period 2026-01-01',
  inputs: {
    cycleLengthDaysText: '28',
    lastPeriodIso: '2026-01-01',
    ovulationIso: '',
    ovulationManual: false,
    showNaturalSensitivity: false,
    naturalSensitivityMiu: '25' as const,
    ivfTransferIso: '',
    embryoAgeDays: 5 as const,
    showIvfSensitivity: false,
    ivfSensitivityMiu: '25' as const,
  },
  outputs: {
    ovulationIso: '2026-01-15',
    naturalBloodIso: '2026-01-25',
    naturalUrineIso: '2026-01-29',
    cycleLengthDays: 28,
  },
  prose:
    'For a 28-day cycle starting 2026-01-01, ovulation is estimated 2026-01-15; educational blood timing around 2026-01-25 and urine home test around 2026-01-29.',
} as const;