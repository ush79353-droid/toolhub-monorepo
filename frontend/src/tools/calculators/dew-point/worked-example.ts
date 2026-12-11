/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Dew point at 20°C and 65% RH',
  inputs: {
    airTemp: 20,
    airUnit: 'C' as const,
    humidity: 65,
    dewPoint: null,
    dewUnit: 'C' as const,
  },
  outputs: {
    target: 'dew-point' as const,
    airTempC: 20,
    humidity: 65,
    dewPointC: 13.2,
    dewPointDisplay: 13.2,
    primaryFormatted: '13.2°C',
    summaryText: 'Result: 13.2°C',
    explanation: 'Dew point 13.2°C from 20°C at 65% RH.',
  },
  prose:
    'At 20°C and 65% relative humidity, the Magnus–Tetens dew point is 13.2°C.',
} as const;
