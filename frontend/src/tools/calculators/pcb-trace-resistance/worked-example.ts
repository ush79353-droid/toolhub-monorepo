/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 mm × 35 µm copper, 10 cm at 25 °C',
  inputs: {
    width: '1',
    widthUnit: 'mm' as const,
    length: '10',
    lengthUnit: 'cm' as const,
    thickness: '35',
    thicknessUnit: 'um' as const,
    ambient: '25',
    ambientUnit: 'C' as const,
    resistivity: '1.724e-8',
    alpha: '0.00393',
    t0: '20',
    current: '',
    currentUnit: 'A' as const,
    resistanceDisplayUnit: 'ohm' as const,
  },
  outputs: {
    resistanceOhm: 0.05022504571428572,
    resistanceAtRefOhm: 0.04925714285714286,
    rhoT: 1.7578766e-8,
    areaMm2: 0.035,
    evalTempC: 25,
    resistancePerMeter: 0.5022504571428571,
    conductanceS: 19.910385063433917,
  },
  prose:
    'A 1 mm × 35 µm copper trace 10 cm long at 25 °C has resistance ≈ 0.050225 Ω (ρ corrected from 20 °C).',
} as const;
