/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Low 4Ts HIT pretest probability (score 0)',
  inputs: {
    plateletFall: 'under30' as const,
    timing: 'onset_under4_no_heparin' as const,
    plateletNadir: 'under10' as const,
    thrombosis: 'none' as const,
    otherCauses: 'definite' as const,
  },
  outputs: {
    score: 0,
    formattedScore: '0',
    thrombocytopeniaPoints: 0,
    timingPoints: 0,
    thrombosisPoints: 0,
    otherCausesPoints: 0,
    probabilityBand: 'low' as const,
    interpretation:
      'The probability of HIT (Heparin-Induced Thrombocytopenia) is low (~5%).',
  },
  prose:
    'With fall under 30%, nadir under 10, timing onset under 4 days without prior heparin, no thrombosis, and definite other causes, the 4Ts score is 0 (low HIT probability, ~5%).',
} as const;
