/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Medium clearance crate for a 40×60 cm dog',
  inputs: {
    heightCm: 40,
    lengthCm: 60,
    clearanceId: 'medium' as const,
  },
  outputs: {
    clearanceCm: 7.6,
    minHeightCm: 47.6,
    minLengthCm: 67.6,
    interpretation: 'Min crate ≈ 47.6 cm H × 67.6 cm L (+7.6 cm).',
  },
  prose:
    'A dog measuring 40 cm high and 60 cm long needs a minimum crate of about 47.6 cm H × 67.6 cm L with medium (+7.6 cm) clearance.',
} as const;
