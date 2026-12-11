/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1:4 concentrate-to-solvent dilution of 1000 mL',
  inputs: {
    convention: 'concentrate-to-solvent' as const,
    mode: 'from-final' as const,
    ratioPreset: '1:4',
    volumeUnit: 'mL' as const,
    finalVolume: '1000',
  },
  outputs: {
    concentrateParts: 1,
    otherParts: 4,
    finalVolumeLiters: 1,
    concentrateVolumeLiters: 0.2,
    solventVolumeLiters: 0.8,
    concentratePercentage: 20,
    solventPercentage: 80,
    dilutionFactor: 5,
    concentrateToSolventRatio: '1:4',
    concentrateToFinalRatio: '1:5',
  },
  prose:
    'A 1:4 concentrate-to-solvent mix for 1000 mL final volume needs 200 mL concentrate and 800 mL solvent (20% / 80%; dilution factor 5).',
} as const;
