/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Ellipsoid ABC/2 with simplified slice count',
  inputs: {
    lengthCm: 4,
    widthCm: 3,
    sliceThicknessMm: 5,
    shape: 'ellipsoid' as const,
    numberOfSlices: 10,
    slicesGe75: null,
    slices25to75: null,
    slicesLt25: null,
    usedWeightedSlices: false,
  },
  outputs: {
    volumeMl: 30,
    formattedVolumeMl: '30',
    cCm: 5,
    weightedSliceCount: null,
    usedWeightedSlices: false,
    divisor: 2,
    formulaLabel: 'ABC/2',
    explanation:
      'ABC/2: A×B×C/2 with C = 10 slices × 0.5 cm → C = 5 cm → 30 mL.',
  },
  prose:
    'An ellipsoid hematoma with A = 4 cm, B = 3 cm, 10 slices at 5 mm thickness (C = 5 cm) has an ABC/2 volume of 30 mL.',
} as const;
