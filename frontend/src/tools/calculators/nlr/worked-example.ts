/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Absolute NLR from ANC 4 and ALC 2',
  inputs: {
    mode: 'absolute' as const,
    neutrophilText: '4',
    lymphocyteText: '2',
  },
  outputs: {
    nlr: 2,
    formattedNlr: '2',
  },
  prose:
    'With absolute neutrophils 4 and lymphocytes 2 (×10³/µL), NLR = 4 ÷ 2 = 2.',
} as const;
