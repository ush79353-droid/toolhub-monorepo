/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert micrograms to milligrams',
  inputs: {
    source: 'mcg' as const,
    mcg: 250,
    mg: null,
  },
  outputs: {
    source: 'mcg' as const,
    mcg: 250,
    mg: 0.25,
  },
  prose:
    '250 micrograms (mcg) equals 0.25 milligrams (mg).',
} as const;
