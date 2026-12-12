/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Natural urine timing after a 28-day cycle',
  inputs: {
    cycleLengthDaysText: '28',
    lastPeriodIso: '2026-01-01',
    ovulationIso: '',
    ovulationManual: false,
    showNaturalSensitivity: true,
    naturalSensitivityMiu: '25' as const,
    ivfTransferIso: '',
    embryoAgeDays: 5 as const,
    showIvfSensitivity: true,
    ivfSensitivityMiu: '25' as const,
  },
  outputs: {
    ovulationIso: '2026-01-15',
    naturalBloodIso: '2026-01-25',
    naturalUrineIso: '2026-01-29',
  },
  prose:
    'With a last period on 01/01/2026 and a 28-day cycle (25 mIU/mL sensitivity), ovulation is about 01/15/2026; educational blood timing is 01/25/2026 and urine about 01/29/2026.',
} as const;
