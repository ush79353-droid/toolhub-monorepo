/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10% loss from 80 kg to 72 kg',
  inputs: {
    pastText: '80',
    pastUnit: 'kg' as const,
    currentText: '72',
    currentUnit: 'kg' as const,
  },
  outputs: {
    lossKg: 8,
    percent: 10,
    formattedLoss: '8',
    formattedPercent: '10',
  },
  prose:
    'Dropping from 80 kg to 72 kg is 8 kg lost, a 10% weight loss relative to the starting weight.',
} as const;