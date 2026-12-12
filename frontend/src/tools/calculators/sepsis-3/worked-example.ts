/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'qSOFA high without SOFA rise',
  inputs: {
    qsofaHigh: true,
    sofaHigh: false,
    vasopressors: false,
    lactateHigh: false,
  },
  outputs: {
    classification: 'not_sepsis' as const,
    headline: 'SOFA <2 — Sepsis-3 sepsis definition not met on this screen.',
  },
  prose:
    'With elevated qSOFA but SOFA <2, no vasopressors, and lactate not high, the classification is not_sepsis: SOFA <2 — Sepsis-3 sepsis definition not met on this screen.',
} as const;
