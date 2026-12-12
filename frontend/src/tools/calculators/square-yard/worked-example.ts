/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '18×12 ft rectangle with cost',
  inputs: {
    shape: 'rectangle' as const,
    sideAFt: 18,
    sideBFt: 12,
    radiusFt: null,
    baseFt: null,
    heightFt: null,
    areaMaterialPerYd2: 20,
    areaLaborPerYd2: 30,
    borderMaterialPerYd: 10,
    borderLaborPerYd: 10,
  },
  outputs: {
    areaYd2: 24,
    perimeterYd: 20,
    totalCost: 1600,
    interpretation: '24 yd², perimeter 20 yd → 1600 PKR.',
    sourceNote:
      'Convert feet→yards (÷3); area/perimeter by shape; cost = area×unit area prices + perimeter×border prices.',
    disclaimer:
      'Educational estimate. Diagrams are schematic; verify field measurements before purchasing.',
  },
  prose:
    'An 18×12 ft rectangle is 24 yd² with a 20 yd perimeter, totaling 1600 PKR at the sample prices.',
} as const;
