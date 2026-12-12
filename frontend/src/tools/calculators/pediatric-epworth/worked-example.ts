/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'ESS-CHAD all never (0)',
  inputs: {
    reading: '0' as const,
    watching: '0' as const,
    classroom: '0' as const,
    passenger: '0' as const,
    lyingDown: '0' as const,
    talking: '0' as const,
    afterLunch: '0' as const,
    eating: '0' as const,
  },
  outputs: {
    total: 0,
    bandId: 'lowerNormal',
    bandLabel: 'Lower normal daytime sleepiness',
  },
  prose:
    'When all eight ESS-CHAD items are scored Never (0), the total is 0 and the band is lower normal daytime sleepiness.',
} as const;
