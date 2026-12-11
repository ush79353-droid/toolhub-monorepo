/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 0 °C to Fahrenheit and Kelvin',
  inputs: {
    value: 0,
    from: 'C' as const,
    toF: 'F' as const,
    toK: 'K' as const,
  },
  outputs: {
    fahrenheit: 32,
    kelvin: 273.15,
    displayF: '32',
    displayK: '273.15',
  },
  prose:
    '0 °C converts to 32 °F and 273.15 K on the Metric to Standard temperature scale.',
} as const;
