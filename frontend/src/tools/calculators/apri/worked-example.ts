/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Wai-style APRI fibrosis index',
  inputs: {
    astLevel: 110,
    astUpperLimit: 40,
    plateletCount: 110,
  },
  outputs: {
    apri: 2.5,
    formattedApri: '2.5',
  },
  prose:
    'With AST 110 IU/L, AST ULN 40 IU/L, and platelets 110 ×10⁹/L, the APRI is 2.5.',
} as const;
