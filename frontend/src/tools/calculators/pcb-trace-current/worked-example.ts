/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Internal 1 mm × 35 µm, ΔT 10 °C',
  inputs: {
    location: 'internal' as const,
    width: '1',
    widthUnit: 'mm' as const,
    thickness: '35',
    thicknessUnit: 'um' as const,
    deltaT: '10',
    ambient: '25',
    length: '',
    lengthUnit: 'mm' as const,
    resistivity: '1.724e-8',
    alpha: '0.00393',
  },
  outputs: {
    maxCurrentA: 1.1957810997230627,
    areaMm2: 0.035,
    areaMil2: 54.25010850021701,
    operatingTempC: 35,
    currentDensityAPerMm2: 34.16517427780179,
    k: 0.024,
  },
  prose:
    'An internal 1 mm × 35 µm trace with a 10 °C rise allows about 1.19578 A (IPC-2221, area 0.035 mm²).',
} as const;
