/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Estimated standing desk for 170 cm stature',
  inputs: {
    focus: 'standing' as const,
    statureCm: 170,
    heightIncludesShoes: true,
    shoeHeightCm: 0,
    method: 'estimated' as const,
    personalAdjustmentCm: 0,
    showSchedule: false,
  },
  outputs: {
    standingDeskCm: 107.1,
    standingDeskIn: 42.2,
    standingFeetInches: { feet: 3, inches: 6.2 },
    standingRangeLowCm: 104.6,
    standingRangeHighCm: 109.7,
    standingMethod: 'estimated' as const,
    standingIsEstimate: true,
    interpretation:
      'Based on your entered height of 170 cm and the selected estimation method (stature × 0.63), your standing desk height starting point is approximately 107.1 cm. Adjust this recommendation to match your measured elbow position and comfort.',
  },
  prose:
    'For a 170 cm stature with shoes included, the estimated standing desk starting height is 107.1 cm (about 42.2 in).',
} as const;
