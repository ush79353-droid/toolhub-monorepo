/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One regular beer (US/Canada)',
  inputs: {
    region: 'us_canada' as const,
    regularBeerCount: '1',
    pintBeerCount: '0',
    bomberBeerCount: '0',
    wineCount: '0',
    maltLiquorCount: '0',
    spiritCount: '0',
    margaritaCount: '0',
    martiniCount: '0',
    mojitoCount: '0',
    rumCokeCount: '0',
    vodkaTonicCount: '0',
    customVolumeRaw: '',
    customVolumeUnit: 'mL' as const,
    customAbvRaw: '',
    customCountRaw: '1',
  },
  outputs: {
    region: 'us_canada' as const,
    gramsPerStandardDrink: 14,
    totalEthanolGrams: 14,
    standardDrinks: 1,
    customEthanolGrams: 0,
    customStandardDrinks: 0,
    regionNote:
      'USA/Canada mode uses 14 g (US Dietary Guidelines). Canada’s official definition is 13.45 g — grouped approximation.',
  },
  prose:
    'One regular beer (12 fl oz at 5% ABV) is 1 standard drink under the USA/Canada 14 g definition (14 g ethanol).',
} as const;
