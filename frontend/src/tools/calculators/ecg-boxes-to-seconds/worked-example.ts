/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One small box at 25 mm/s',
  inputs: {
    boxCount: 1,
    boxType: 'small' as const,
    paperSpeed: 25 as const,
    durationUnit: 'sec' as const,
  },
  outputs: {
    durationSeconds: 0.04,
    durationDisplay: 0.04,
    durationUnit: 'sec' as const,
    formattedDuration: '0.04',
    boxWidthMm: 1,
    paperSpeedMmPerSec: 25,
    boxCount: 1,
  },
  prose:
    'One small (1 mm) box at 25 mm/s lasts 0.04 seconds.',
} as const;
