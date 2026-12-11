/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'UK units for a 500 ml drink at 5% ABV',
  inputs: {
    lowBeerCount: null,
    lowBeerSize: 'pint' as const,
    standardBeerCount: null,
    standardBeerSize: 'bottle' as const,
    strongBeerCount: null,
    strongBeerSize: 'can' as const,
    wineStandardCount: null,
    showMoreSizes: false,
    wineSmallCount: null,
    wineLargeCount: null,
    champagneCount: null,
    alcopopCount: null,
    spiritCount: null,
    customOpen: true,
    customVolumeMl: 500,
    customAbvPercent: 5,
    customCount: 1,
    margaritaCount: null,
    mojitoCount: null,
    martiniCount: null,
    rumCokeCount: null,
    vodkaTonicCount: null,
    country: 'uk' as const,
  },
  outputs: {
    ukUnits: 2.5,
    ethanolGrams: 20,
    displayUnits: 2.5,
    formattedDisplay: '2.5',
  },
  prose:
    'A custom 500 ml drink at 5% ABV counts as 2.5 UK alcohol units (20 g ethanol).',
} as const;
