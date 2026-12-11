/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'HbA1c 7% to estimated average glucose',
  inputs: {
    a1cPercent: 7,
    glucoseUnit: 'mg/dL' as const,
  },
  outputs: {
    eagMgDl: 154.2,
    eagDisplay: 154.2,
    category: 'diabetes',
    categoryLabel: 'Diabetes',
    formattedA1c: '7.0',
    formattedEag: '154',
  },
  prose:
    'An HbA1c of 7% corresponds to an estimated average glucose of 154 mg/dL (ADAG), in the diabetes category.',
} as const;
