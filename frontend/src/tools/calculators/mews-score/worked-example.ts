/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Normal vitals yield MEWS total 0',
  inputs: {
    sbp: 120,
    hr: 80,
    tempC: 37,
    rr: 12,
    urine: 'normal' as const,
    avpu: 'alert' as const,
  },
  outputs: {
    total: 0,
    components: {
      sbp: 0,
      hr: 0,
      temp: 0,
      rr: 0,
      urine: 0,
      avpu: 0,
    },
    bandLabel: 'Stable range on common educational charts (<3)',
  },
  prose:
    'With SBP 120, HR 80, temperature 37 °C, RR 12, normal urine, and alert AVPU, the MEWS total is 0 (stable range <3).',
} as const;
