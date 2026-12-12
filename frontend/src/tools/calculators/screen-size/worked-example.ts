/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '55″ 16:9 flat screen',
  inputs: {
    diagonalIn: 55,
    aspectA: 16,
    aspectB: 9,
    aspectLabel: '16:9',
    aspectUse: 'HDTV, modern monitors',
    screenType: 'flat' as const,
    mode: 'diagonal-ar' as const,
  },
  outputs: {
    widthIn: 47.9366545419,
    heightIn: 26.9643681798,
    areaIn2: 1292.58160238,
    diagonalCm: 139.7,
    widthCm: 121.759102536,
    heightCm: 68.4894951767,
    areaCm2: 8339.21946591,
    summaryText: '55.0" 16:9 · 47.94×26.96 in · 1292.6 in²',
  },
  prose:
    'A 55″ 16:9 flat screen is about 47.94 in wide by 26.96 in tall, with an area of about 1292.6 in².',
} as const;
