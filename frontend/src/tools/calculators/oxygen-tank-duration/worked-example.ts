/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'E tank at 2000 psi and 2 LPM',
  inputs: {
    tankCode: 'E' as const,
    pressurePsi: 2000,
    flowLpm: 2,
  },
  outputs: {
    remainingMinutes: 280,
    remainingMinutesRounded: 280,
    durationLabel: '4 hours 40 minutes',
    conversionFactor: 0.28,
  },
  prose:
    'An E tank at 2000 psi flowing 2 LPM lasts about 280 minutes (4 hours 40 minutes).',
} as const;
