/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Men/unisex glove size from palm circumference',
  inputs: {
    gloveStyle: 'men-unisex' as const,
    handCircumferenceCm: 21,
  },
  outputs: {
    recommendedSize: 'M',
    numericSize: '9',
    handCircumferenceCm: 21,
    handCircumferenceInches: 8.26771653543307,
    minimumCircumferenceCm: 21,
    maximumCircumferenceCm: 23,
    betweenSizes: true,
    betweenLabels: 'S / M',
    isOutOfRange: false,
  },
  prose:
    'A palm circumference of 21 cm on the men/unisex chart estimates glove size M (≈ 9), near the S / M boundary.',
} as const;
