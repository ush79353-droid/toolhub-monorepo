/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 bar absolute to PSIG',
  inputs: {
    source: 'bar' as const,
    bar: 10,
    psig: null,
    reference: 'absolute' as const,
    atmosphericBar: 1.01325,
  },
  outputs: {
    bar: 10,
    psig: 130.34178920344073,
    display: '130.341789',
  },
  prose:
    '10 bar absolute with atmospheric pressure 1.01325 bar equals 130.341789 PSIG.',
} as const;
