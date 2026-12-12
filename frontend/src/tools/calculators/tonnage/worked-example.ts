/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '50 m² area × 0.1 m depth aggregate base',
  inputs: {
    areaM2: 50,
    depthM: 0.1,
    densityKgM3: 2242.6,
    wastePct: 0,
    pricePerTonne: null,
  },
  outputs: {
    areaM2: 50,
    volumeM3: 5,
    densityKgM3: 2242.6,
    massKg: 11213,
    tonnageT: 11.213,
    tonnageWithWasteT: 11.213,
    totalCost: null,
    interpretation: '11.213 t',
  },
  prose:
    'A 50 m² area at 0.1 m depth with aggregate density 2,242.6 kg/m³ yields 5 m³ volume and 11.213 t of material (no waste).',
} as const;
