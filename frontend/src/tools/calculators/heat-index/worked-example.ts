/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Heat index at 30°C and 70% RH',
  inputs: {
    airTemp: 30,
    airUnit: 'C' as const,
    humidity: 70,
  },
  outputs: {
    airTempF: 86,
    relativeHumidity: 70,
    dewPointC: 23.9,
    heatIndexF: 95.1,
    heatIndexDisplay: 35,
    heatIndexFormatted: '35°C',
    category: 'extreme-caution',
    categoryLabel: 'Extreme Caution',
  },
  prose:
    'At 30°C and 70% relative humidity, the heat index is 35°C (95.1°F), classified as Extreme Caution.',
} as const;
