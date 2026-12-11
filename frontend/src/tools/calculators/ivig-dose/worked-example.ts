/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'General IVIG dose from ideal body weight',
  inputs: {
    calculationType: 'general' as const,
    sex: 'female' as const,
    weightText: '70',
    weightUnit: 'kg' as const,
    heightText: '165',
    heightUnit: 'cm' as const,
    dosingText: '1',
    dosingUnit: 'g/kg' as const,
    fetalCellsPercentText: '',
  },
  outputs: {
    product: 'ivig' as const,
    weightKg: 70,
    heightCm: 165,
    bmi: 25.71166207529844,
    idealBodyWeightKg: 56.90944881889762,
    dosingWeightKg: 56.90944881889762,
    weightBasis: 'ideal' as const,
    dosingGPerKg: 1,
    ivigDoseGrams: 56.90944881889762,
    statusHeadline: 'IVIG dose estimate',
    statusDetail:
      '1 g/kg × 56.91 kg (ideal) ≈ 56.91 g. Educational only — not a dispensing order.',
  },
  prose:
    'A 70 kg, 165 cm female at 1 g/kg uses an ideal dosing weight of 56.90944881889762 kg, for an IVIG dose of about 56.91 g.',
} as const;
