/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '4-step rounded-nosing stair carpet',
  inputs: {
    steps: 4,
    riserCm: 18,
    treadCm: 25,
    landingCm: 100,
    widthCm: 100,
    withNosing: true,
    nosingShape: 'rounded' as const,
    nosingThicknessCm: 2,
    nosingOverhangCm: 2.5,
    extraLengthCm: 10,
    extraWidthCm: 2,
    pricePerM2: 32,
  },
  outputs: {
    carpetLengthCm: 273.5664,
    carpetWidthCm: 102,
    carpetAreaM2: 2.790377,
    totalCost: 89.29,
    interpretation: '273.57 cm × 102 cm → 2.79 m².',
    sourceNote:
      'Omni stair-carpet path: risers (± nosing perimeter) + treads + landing + allowances.',
    disclaimer:
      'Educational estimate. Pattern matching, seams, and underlay are not included.',
  },
  prose:
    'A 4-step stair with 18 cm risers, 25 cm treads, rounded nosing, and a 100 cm landing needs 273.5664 cm × 102 cm of carpet (2.790377 m²), costing 89.29 at 32 per m².',
} as const;
