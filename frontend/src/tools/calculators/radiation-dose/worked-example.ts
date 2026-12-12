/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Default natural baseline annual dose',
  inputs: {
    internalMrem: '240',
    cosmicMrem: '26',
    terrestrialMrem: '21',
    cigarettesPerDay: '0',
    nearNuclear: false,
    nearCoal: false,
    stoneHouse: false,
    smokeDetector: false,
    porcelainDental: false,
    workerMrem: '0',
    travelDistance: '0',
    travelUnit: 'mi' as const,
    airportScreening: false,
    luggageXray: false,
    xrayCount: '0',
    xrayKind: 'dental' as const,
    ctAbdomenCount: '0',
    ctChestCount: '0',
    ctHeadCount: '0',
    mammogramCount: '0',
    thyroidIodine: false,
  },
  outputs: {
    totalMrem: 287,
    totalMsv: 2.87,
    formattedTotalMrem: '287',
    formattedTotalMsv: '2.87',
    vsUsAverage: 'lower' as const,
  },
  prose:
    'With natural baseline contributions of 240 + 26 + 21 mrem/year, the estimated annual dose is 287 mrem (2.87 mSv), lower than the 361 mrem/year US average.',
} as const;
