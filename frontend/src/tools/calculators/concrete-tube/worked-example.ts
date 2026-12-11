/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hollow tube 1 m outer, 0.5 m inner, 2 m high',
  inputs: {
    outerDiameterM: 1,
    innerDiameterM: 0.5,
    heightM: 2,
    quantity: 1,
    densityKgM3: 2400,
    bagSizeKg: 27,
    wastePct: 0,
  },
  outputs: {
    volumeM3: 1.178097,
    volumeWithWasteM3: 1.178097,
    weightKg: 2827.4334,
    bagsNeeded: 105,
    totalCostPkr: null,
    interpretation: '1.1781 m³ · 105 bags @0% waste.',
  },
  prose:
    'A hollow concrete tube with 1 m outer diameter, 0.5 m inner diameter, and 2 m height needs 1.178097 m³ of concrete (2827.4334 kg), or 105 bags of 27 kg with no waste allowance.',
} as const;
