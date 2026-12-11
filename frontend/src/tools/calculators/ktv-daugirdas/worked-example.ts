/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Daugirdas Kt/V for 60→18 mg/dL over 4 hours',
  inputs: {
    r: 0.3,
    tHours: 4,
    ufLiters: 2.5,
    weightKg: 70,
  },
  outputs: {
    r: 0.3,
    ktv: 1.4221254413284232,
    urrPercent: 70,
    formattedKtv: '1.42',
    formattedUrr: '70',
    disclaimer:
      'Educational single-pool second-generation Daugirdas Kt/V and URR only — not a dialysis prescription.',
  },
  prose:
    'With post/pre BUN ratio R=0.3 (60→18 mg/dL), t=4 h, UF=2.5 L and post-weight 70 kg, Daugirdas Kt/V is 1.42 and URR is 70%.',
} as const;
