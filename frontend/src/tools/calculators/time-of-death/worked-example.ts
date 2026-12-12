/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Time since death at 86 °F body, 70 °F ambient',
  inputs: {
    mode: 'timeSinceDeath' as const,
    bodyTemperature: '86',
    ambientTemperature: '70',
    elapsedTime: '',
    tempUnit: 'F' as const,
    timeUnit: 'hr' as const,
  },
  outputs: {
    centralTime: 16.8,
    minTime: 14.28,
    maxTime: 19.32,
    formattedCentral: '16.8 hr',
    formattedMin: '14.3 hr',
    formattedMax: '19.3 hr',
    coolingRateFPerHr: 0.75,
  },
  prose:
    'With body temperature 86 °F and ambient 70 °F, the Glaister-style estimate is about 16.8 hr since death (roughly 14.3–19.3 hr).',
} as const;
