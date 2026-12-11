/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One plastic bag reuse vs alternatives',
  inputs: {
    bagTypeId: 'plastic' as const,
    reuseTimes: '1',
    thrownPerWeek: '5',
  },
  outputs: {
    bagName: 'plastic bag',
    reuseTimes: 1,
    equivalences: [
      { id: 'paper', name: 'paper bag', usesForEquivalentFootprint: 3 },
      {
        id: 'reusable',
        name: 'reusable plastic bag',
        usesForEquivalentFootprint: 4,
      },
      {
        id: 'cotton',
        name: 'cotton / material bag',
        usesForEquivalentFootprint: 131,
      },
    ],
    bagsPerYear: 260.9,
  },
  prose:
    'One plastic bag used once matches the carbon footprint of about 3 paper, 4 reusable plastic, or 131 cotton bag uses; discarding 5 bags/week is about 260.9/year.',
} as const;
