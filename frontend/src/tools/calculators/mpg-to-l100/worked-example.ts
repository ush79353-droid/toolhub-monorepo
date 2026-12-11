/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'US mpg to L/100 km',
  inputs: {
    value: 30,
    unit: 'usMpg' as const,
  },
  outputs: {
    kmPerLiter: 12.75431122290816,
    lPer100Km: 7.840486111111111,
    display: '7.840486111111',
  },
  prose:
    '30 US mpg converts to 7.840486111111 L/100 km (12.75431122290816 km/L).',
} as const;
