/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '42 minutes plus 16 minutes',
  inputs: {
    entries: [
      { value: 42, unit: 'minutes' as const, sign: 1 as const },
      { value: 16, unit: 'minutes' as const, sign: 1 as const },
    ],
    resultUnit: 'minutes' as const,
  },
  outputs: {
    totalSeconds: 3480,
    totalValue: 58,
    formattedResult: '58 minutes',
  },
  prose:
    'Adding 42 minutes and 16 minutes gives a total of 58 minutes.',
} as const;
