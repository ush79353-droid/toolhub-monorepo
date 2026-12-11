/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Stock volume for a 1e7 to 100 cells/mL dilution',
  inputs: {
    initialConcentration: 1e7,
    volumeForSuspension: null,
    finalConcentration: 100,
    finalVolume: 1,
  },
  outputs: {
    solvedField: 'volumeForSuspension',
    initialConcentration: 10000000,
    volumeForSuspension: 0.00001,
    finalConcentration: 100,
    finalVolume: 1,
    diluentVolume: 0.99999,
    dilutionFactor: 100000,
  },
  prose:
    'To dilute 10,000,000 cells/mL down to 100 cells/mL in 1 mL final volume, use 0.00001 mL of stock (dilution factor 100,000×).',
} as const;
