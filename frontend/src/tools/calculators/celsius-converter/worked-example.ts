/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '0 °C to Fahrenheit',
  inputs: {
    value: 0,
    from: 'celsius' as const,
    to: 'fahrenheit' as const,
  },
  outputs: {
    result: 32,
    display: '32',
  },
  prose: '0 °C converts to 32 °F.',
} as const;
