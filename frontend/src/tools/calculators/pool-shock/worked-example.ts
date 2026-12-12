/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Cal-hypo shock +5 ppm in 10,000 L',
  inputs: {
    mode: 'desired-increase' as const,
    shockType: 'cal-hypo' as const,
    volumeLiters: 10000,
    tacPpm: 3,
    facPpm: 1,
    chlorineIncreasePpm: 5,
    granularPercent: 65,
    liquidAvailableGL: 100,
    currency: 'USD' as const,
    packageSize: 1,
    packageUnit: 'kg' as const,
    pricePerPackage: null,
    helperVolumeLiters: null,
  },
  outputs: {
    cacPpm: 2,
    availableChlorineG: 50,
    productMassG: 76.923077,
    productMassKg: 0.076923,
    chlorineIncreasePpm: 5,
  },
  prose:
    'Raising available chlorine by 5 ppm in a 10,000 L pool (TC 3, FC 1 → CC 2 ppm) needs 50 g available chlorine, or about 76.923077 g of 65% calcium hypochlorite.',
} as const;
