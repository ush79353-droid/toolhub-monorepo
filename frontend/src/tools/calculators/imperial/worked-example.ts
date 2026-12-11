/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '12 inches across imperial and metric length units',
  inputs: {
    category: 'length' as const,
    sourceKey: 'in',
    value: 12,
  },
  outputs: {
    ft: 0.9999999999999998,
    cm: 30.479999999999997,
    m: 0.30479999999999996,
    explanation: 'Category: Length\n12 in\n1 ft\n30.48 cm\n0.3048 m',
  },
  prose:
    '12 inches convert to 1 ft, 30.48 cm, and 0.3048 m.',
} as const;
