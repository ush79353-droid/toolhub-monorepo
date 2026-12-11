/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Absolute zero Kelvin to Celsius',
  inputs: {
    value: 0,
    fromUnit: 'kelvin' as const,
    toUnit: 'celsius' as const,
  },
  outputs: {
    result: -273.15,
  },
  prose:
    '0 kelvin equals −273.15°C (absolute zero).',
} as const;
