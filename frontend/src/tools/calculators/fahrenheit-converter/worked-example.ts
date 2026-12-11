/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '32°F to Celsius and Kelvin',
  inputs: {
    value: 32,
    fromUnit: 'fahrenheit' as const,
    toUnit: 'celsius' as const,
  },
  outputs: {
    celsius: 0,
    kelvin: 273.15,
    displayCelsius: '0',
  },
  prose:
    '32°F converts to 0°C and 273.15 K.',
} as const;
