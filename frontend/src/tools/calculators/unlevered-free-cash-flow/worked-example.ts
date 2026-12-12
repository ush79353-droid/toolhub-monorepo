/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'UFCF from EBIT with 25% ETR',
  inputs: {
    ebit: 400_000,
    etrPercent: 25,
    da: 50_000,
    capex: 80_000,
    changeInWc: 20_000,
  },
  outputs: {
    nopat: 300_000,
    ufcf: 250_000,
  },
  prose:
    'EBIT 400,000 at a 25% ETR gives NOPAT 300,000; adding D&A 50,000 and subtracting CapEx 80,000 and ΔWC 20,000 yields UFCF 250,000.',
} as const;