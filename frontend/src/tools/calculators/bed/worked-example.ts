/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Short schedule 60 Gy in 2 Gy fractions',
  inputs: {
    duration: 'short' as const,
    alphaBeta: 10,
    dosePerFraction: 2,
    dosePerFractionUnit: 'Gy' as const,
    totalDose: 60,
    totalDoseUnit: 'Gy' as const,
    doseRateFactor: null,
    resultUnit: 'Gy' as const,
  },
  outputs: {
    bedGy: 72,
    eqd2Gy: 60,
    formattedBed: '72',
    formattedEqd2: '60',
  },
  prose:
    'A short 60 Gy course in 2 Gy fractions with α/β = 10 gives BED 72 Gy and EQD2 60 Gy.',
} as const;
