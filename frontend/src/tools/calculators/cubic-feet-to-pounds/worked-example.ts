/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Concrete volume to weight',
  inputs: {
    source: 'cubicFeet' as const,
    category: 'nonMetals' as const,
    materialId: 'concrete',
    densityValue: 149.83,
    densityUnit: 'lbPerFt3' as const,
    cubicFeet: 5,
    pounds: null,
  },
  outputs: {
    materialName: 'Concrete',
    densityLbPerFt3: 149.83,
    cubicFeet: 5,
    pounds: 749.1500000000001,
    explanation: '5 ft³ × 149.83 lb/ft³ = 749.15 lb',
  },
  prose:
    '5 cubic feet of concrete at 149.83 lb/ft³ weighs 749.15 pounds.',
} as const;
