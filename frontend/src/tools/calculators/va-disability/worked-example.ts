/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '50%, 30%, and 20% disabilities combined',
  inputs: {
    conditions: [
      { id: 'a', rating: 50 as const, limb: 'none' as const },
      { id: 'b', rating: 30 as const, limb: 'none' as const },
      { id: 'c', rating: 20 as const, limb: 'none' as const },
    ],
    dependents: {
      maritalStatus: 'single' as const,
      childrenUnder18: 0,
      childrenOver18InSchool: 0,
      dependentParents: 0 as const,
    },
  },
  outputs: {
    combinedBeforeRounding: 72,
    combinedRating: 70,
    monthlyCompensation: 1808.45,
  },
  prose:
    'Three service-connected ratings of 50%, 30%, and 20% combine to 72% before rounding (70% rounded) with an estimated $1,808.45 monthly compensation for a single veteran with no dependents in 2026.',
} as const;