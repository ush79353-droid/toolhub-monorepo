/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'LMP 2026-01-01, 28-day cycle',
  inputs: {
    cycleLengthDaysText: '28',
    lastPeriodIso: '2026-01-01',
    ovulationIso: '',
    ovulationManual: false,
    ivfTransferIso: '',
    embryoAgeDays: 5,
    selectTestSensitivity: false,
    testSensitivityMiu: '25',
  },
  outputs: {
    ovulationIso: '2026-01-15',
    naturalBloodIso: '2026-01-25',
    naturalUrineIso: '2026-01-29',
    interpretation:
      'Natural conception (approx.): blood test around 01/25/2026; urine test around 01/29/2026.',
  },
  prose:
    'With last period on 2026-01-01 and a 28-day cycle, ovulation is about 2026-01-15, blood testing around 2026-01-25, and urine testing around 2026-01-29.',
} as const;
