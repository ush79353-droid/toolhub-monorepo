/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 1 pound to kilograms',
  inputs: {
    value: '1',
    fromUnit: 'lb' as const,
    toUnit: 'kg' as const,
  },
  outputs: {
    outputValue: 0.45359237,
    outputFormatted: '0.45359237',
    primaryValue: '0.45359237 kg',
    kilograms: 0.45359237,
  },
  prose:
    '1 pound converts to 0.45359237 kilograms (shown as 0.45359237 kg).',
} as const;