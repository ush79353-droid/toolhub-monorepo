/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Fully oriented GCS E4 V5 M6',
  inputs: {
    eye: '4',
    verbal: '5',
    motor: '6',
  },
  outputs: {
    total: 15,
    notation: 'E4V5M6',
  },
  prose:
    'Eye 4, verbal 5, and motor 6 give a Glasgow Coma Scale total of 15 (E4V5M6).',
} as const;
