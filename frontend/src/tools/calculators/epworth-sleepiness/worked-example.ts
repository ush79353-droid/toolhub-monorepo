/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'All Epworth situations scored 0',
  inputs: {
    reading: '0',
    watchingTv: '0',
    publicPlace: '0',
    passenger: '0',
    lyingDown: '0',
    talking: '0',
    afterLunch: '0',
    inTraffic: '0',
  },
  outputs: {
    total: 0,
    bandId: 'lowerNormal',
    bandLabel: 'Lower normal daytime sleepiness',
  },
  prose:
    'Answering 0 (would never doze) on all eight Epworth situations gives a total of 0 in the lower normal daytime sleepiness band.',
} as const;
