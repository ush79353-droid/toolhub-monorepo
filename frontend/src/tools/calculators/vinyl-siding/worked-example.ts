/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '3 m × 10 m wall, 365 cm panels, 10% waste',
  inputs: {
    wallHeightM: 3,
    wallWidthM: 10,
    doorCount: 0,
    windowCount: 0,
    doorWidthM: 0.9,
    doorHeightM: 2.1,
    windowWidthM: 1.2,
    windowHeightM: 1.5,
    panelLengthM: 3.65,
    panelHeightM: 0.25,
    pricePerM2Pkr: 50,
    wastePct: 10,
    jChannelPricePerM: 1.5,
    undersillPricePerM: 2,
    starterPricePerM: 2,
  },
  outputs: {
    grossAreaM2: 30,
    openingsAreaM2: 0,
    netAreaM2: 30,
    areaWithWasteM2: 33,
    panelAreaM2: 0.9125,
    pieces: 37,
    vinylCost: 1688.12,
    jChannelLengthM: 6,
    jChannelCost: 9,
    undersillLengthM: 10,
    undersillCost: 20,
    starterLengthM: 10,
    starterCost: 20,
    totalCost: 1737.12,
    interpretation: '37 panels · net 30 m² · total 1737.12 PKR.',
  },
  prose:
    'A 3 m × 10 m wall with 10% waste needs 37 siding pieces for 33 m² coverage; trim and panel costs total 1,737.12 PKR.',
} as const;