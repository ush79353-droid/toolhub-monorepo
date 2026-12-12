/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Internal 1 A, 1 oz copper, ΔT 10 °C',
  inputs: {
    location: 'internal' as const,
    current: '1',
    currentUnit: 'A' as const,
    thickness: '1',
    thicknessUnit: 'oz' as const,
    deltaT: '10',
    deltaTUnit: 'C' as const,
    ambient: '25',
    ambientUnit: 'C' as const,
    length: '',
    lengthUnit: 'mm' as const,
    resistivity: '1.724e-8',
    alpha: '0.00393',
    t0: '20',
    widthDisplayUnit: 'mil' as const,
  },
  outputs: {
    currentA: 1,
    widthMil: 30.765254445221572,
    widthMm: 0.7814374629086279,
    areaMil2: 42.39306714892737,
    areaMm2: 0.02735031120180198,
    thicknessMm: 0.035,
    operatingTempC: 35,
    deltaTC: 10,
    k: 0.024,
  },
  prose:
    'For 1 A on internal 1 oz copper with a 10 °C rise, IPC-2221 needs about 30.7653 mil (0.781437 mm) width.',
} as const;
