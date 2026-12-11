/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Banana cake with sugar GI lookup',
  inputs: {
    foodId: 'banana-cake-sugar',
  },
  outputs: {
    gi: 47,
    band: 'low',
    bandLabel: 'Low GI',
    foodName: 'Banana cake with sugar',
  },
  prose:
    'Banana cake with sugar has a glycemic index of 47, which classifies as Low GI.',
} as const;
