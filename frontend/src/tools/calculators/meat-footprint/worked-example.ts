/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One beef serving per week, monthly footprint',
  inputs: {
    mode: 'actual' as const,
    period: 'month' as const,
    chickenServings: '0',
    beefServings: '1',
    porkServings: '0',
    lambServings: '0',
    fishServings: '0',
    chickenTarget: '0',
    beefTarget: '0',
    porkTarget: '0',
    lambTarget: '0',
    fishTarget: '0',
  },
  outputs: {
    proteinG: 75.4,
    co2Kg: 32.12,
    waterL: 5805.7,
    landUseM2: 123,
    feedKg: 9.42,
    interpretation:
      'Actual meat footprint per month: ≈ 32.1 kg CO₂e, 5806 L water, 123 m² land, 75 g protein.',
  },
  prose:
    'One beef serving per week scales to about 32.12 kg CO₂e, 5,805.7 L water, 123 m² land, and 75.4 g protein per month.',
} as const;
