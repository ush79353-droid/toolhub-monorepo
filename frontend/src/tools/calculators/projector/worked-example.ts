/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100" 16:9 screen · THX seat · 2000 lm',
  inputs: {
    resolutionPreset: '1080p' as const,
    customWidthPx: '1920',
    customHeightPx: '1080',
    aspectPreset: '16-9' as const,
    customAspectA: '16',
    customAspectB: '9',
    screenDrive: 'diagonal' as const,
    diagonal: '100',
    diagonalUnit: 'in' as const,
    width: '87.16',
    height: '49.03',
    sizeUnit: 'in' as const,
    viewingStandard: 'thx' as const,
    customViewAngleDeg: '36',
    distanceUnit: 'ft' as const,
    showAltRecommendations: false,
    lumens: '2000',
    screenGain: '1',
    ambient: 'dark' as const,
    desiredFl: '',
    throwDrive: 'ratio' as const,
    throwRatio: '1.5',
    throwDistance: '130.74',
    throwDistanceUnit: 'in' as const,
    throwWidth: '87.16',
    throwWidthUnit: 'in' as const,
    offsetPct: '10',
    mountPosition: 'ceiling' as const,
    lensShiftPct: '0',
  },
  outputs: {
    diagonalIn: 100,
    widthIn: 87.1575537125,
    heightIn: 49.0261239633,
    idealDistanceIn: 134.121684101,
    screenFl: 67.3999999999,
    throwRatio: 1.5,
    throwDistanceIn: 130.74,
  },
  prose:
    'A 100" 16:9 screen at 2000 lm and gain 1 yields about 67.4 fL, an ideal THX seat near 134.1 in, and a throw of 130.74 in at ratio 1.5.',
} as const;
