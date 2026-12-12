/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Beech with 1 in circumference and 1 ft height',
  inputs: {
    speciesId: 'beech',
    circumferenceCm: '2.54',
    heightM: '0.3048',
  },
  outputs: {
    speciesName: 'Beech',
    basicValue: 1.06,
    circumferenceIn: 1,
    heightFt: 1,
    treeValueUsd: 1.06,
    interpretation: 'Estimated tree value ≈ $1.06 (Beech).',
  },
  prose:
    'A beech with 2.54 cm circumference (1 in) and 0.3048 m height (1 ft) has an estimated tree value of $1.06.',
} as const;
