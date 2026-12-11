/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'eAG from 7% HbA1c',
  inputs: {
    a1cPercent: 7,
    glucoseUnit: 'mg/dL' as const,
    hasDiabetes: 'yes' as const,
  },
  outputs: {
    a1cPercent: 7,
    eagMgDl: 154.2,
    eagDisplay: 154.2,
    glucoseUnit: 'mg/dL' as const,
    category: 'diabetes' as const,
    categoryLabel: 'Diabetes range (ADA)',
    formattedA1c: '7.0',
    formattedEag: '154',
    hasDiabetes: 'yes' as const,
  },
  prose:
    'An HbA1c of 7.0% corresponds to an estimated average glucose of 154 mg/dL (ADAG).',
} as const;
