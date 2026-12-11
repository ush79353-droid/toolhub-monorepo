/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Basic Dolbear estimate from chirps per minute',
  inputs: {
    formula: 'basic' as const,
    chirps: 120,
    intervalSec: '60' as const,
  },
  outputs: {
    chirpsPerMin: 120,
    tempF: 70,
    tempC: 21.1111,
    interpretation: '≈ 21.11 °C (70 °F) from 120 chirps/min.',
  },
  prose:
    'Counting 120 cricket chirps in 60 seconds (basic formula) estimates about 70 °F (21.1111 °C).',
} as const;
