/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10:1 simplified CR to PSI',
  inputs: {
    direction: 'ratioToPressure' as const,
    numerator: '10',
    denominator: '1',
    atmosphericPressure: '14.7',
    model: 'simplified' as const,
  },
  outputs: {
    normalizedCompressionRatio: 10,
    absolutePressurePsi: 147,
    gaugePressurePsi: 132.3,
    formattedPrimary: '147.00 psia',
  },
  prose:
    'A 10:1 compression ratio at 14.7 psia atmospheric pressure gives about 147.00 psia absolute and 132.30 psig gauge under the simplified model.',
} as const;
