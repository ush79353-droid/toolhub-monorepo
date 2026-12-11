/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1000 W package time on an 800 W microwave',
  inputs: {
    originalTimeSeconds: 180,
    originalWattage: 1000,
    targetWattage: 800,
  },
  outputs: {
    adjustedSeconds: 225,
    mmss: '03:45',
    display: '3 min 45 sec (03:45)',
  },
  prose:
    'A 180-second (3:00) cook labeled for 1000 W needs 225 seconds (3 min 45 sec / 03:45) on an 800 W microwave.',
} as const;
