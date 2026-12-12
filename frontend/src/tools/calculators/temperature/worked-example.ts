/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '0 °C across temperature scales',
  inputs: {
    value: 0,
    from: 'celsius' as const,
  },
  outputs: {
    celsius: 0,
    fahrenheit: 32,
    kelvin: 273.15,
    rankine: 491.66999999999996,
    reaumur: 0,
    romer: 7.5,
    delisle: 150,
    newton: 0,
    displayFahrenheit: '32',
    displayKelvin: '273.15',
  },
  prose:
    '0 °C converts to 32 °F (273.15 K).',
} as const;
