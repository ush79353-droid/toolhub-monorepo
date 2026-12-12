/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Prednisone 5 mg systemic equivalents',
  inputs: {
    sourceId: 'prednisone' as const,
    sourceMg: 5,
  },
  outputs: {
    activeSourceId: 'prednisone' as const,
    hydrocortisone: 20,
    cortisone: 25,
    prednisone: 5,
    prednisolone: 5,
    triamcinolone: 4,
    methylprednisolone: 4,
    dexamethasone: 0.75,
    betamethasone: 0.75,
  },
  prose:
    '5 mg prednisone is approximately equivalent to 20 mg hydrocortisone, 25 mg cortisone, 5 mg prednisolone, 4 mg triamcinolone or methylprednisolone, and 0.75 mg dexamethasone or betamethasone.',
} as const;
