/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2 Galleons, 5 Sickles, 10 Knuts',
  inputs: {
    galleons: 2n,
    sickles: 5n,
    knuts: 10n,
  },
  outputs: {
    totalKnuts: 1141n,
    normalizedGalleons: 2n,
    normalizedSickles: 5n,
    normalizedKnuts: 10n,
    totalSicklesExact: '1141/29',
    totalGalleonsExact: '1141/493',
    totalSicklesApprox: '39.344828',
    totalGalleonsApprox: '2.314402',
    displayNormalized: '2 Galleons, 5 Sickles, and 10 Knuts',
  },
  prose:
    '2 Galleons, 5 Sickles, and 10 Knuts total 1141 Knuts (exact 1141/29 Sickles or 1141/493 Galleons; about 39.344828 Sickles or 2.314402 Galleons).',
} as const;
