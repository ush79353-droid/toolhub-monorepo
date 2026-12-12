/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '70 kg man, Na 120, 2% NaCl at 0.5 mEq/L/h',
  inputs: {
    category: 'adult_male' as const,
    weightText: '70',
    weightUnit: 'kg' as const,
    sodiumText: '120',
    fluid: 'nacl_2' as const,
    aimedChangeText: '0.5',
  },
  outputs: {
    tbwL: 42,
    changePerLiter: 5.162790697674419,
    flowMlPerHr: 96.84684684684684,
    formattedTbw: '42',
    formattedChangePerLiter: '5.16',
    formattedFlow: '96.8',
  },
  prose:
    'For a 70 kg adult male with serum Na 120 mEq/L on 2% NaCl aiming 0.5 mEq/L/h, TBW is 42 L, ΔNa/L is about 5.16 mEq/L, and estimated flow is about 96.8 mL/h.',
} as const;
