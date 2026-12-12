/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Common-cold SIR teaching run',
  inputs: {
    disease: 'commonCold' as const,
    N: 100,
    S: 99.8,
    I: 0.2,
    R: 0,
    days: 200,
  },
  outputs: {
    beta: 0.56,
    gamma: 0.2,
    r0: 2.8,
    diseaseLabel: 'Common cold (R₀=2.8)',
    peakInfected: 27.59,
    peakDay: 19,
  },
  prose:
    'With N=100, S=99.8, I=0.2, R=0 and the common-cold preset (R₀=2.8, β=0.56, γ=0.2), infected peak at about 27.59 on day 19.',
} as const;
