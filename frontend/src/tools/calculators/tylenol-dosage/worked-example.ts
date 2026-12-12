/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Regular strength for headache and muscle pain',
  inputs: {
    symptom: 'headache_muscle',
    product: 'regular_strength',
  },
  outputs: {
    doseLine: 'Take 2 tablets every 4 to 6 hours while symptoms last.',
    maxLine:
      'Do not exceed 10 tablets in 24 hours (unless directed by a doctor). Product 24-hour acetaminophen ceiling from this carton: 3,250 mg.',
    mismatchMessage: null,
  },
  prose:
    'For headache and muscle pain with regular strength tablets, the label is 2 tablets every 4 to 6 hours, not exceeding 10 tablets (3,250 mg acetaminophen) in 24 hours.',
} as const;