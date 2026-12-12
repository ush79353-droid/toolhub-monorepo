/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'External M10×1 5g6g limits',
  inputs: {
    mode: 'external' as const,
    pitchMm: 1,
    majorDiameterMm: 10,
    extPitchGrade: 5,
    extMajorGrade: 6,
    extPosition: 'g' as const,
  },
  outputs: {
    H: 0.866025,
    d: 10,
    d2: 9.350481,
    d1: 8.917468,
    es: -0.026,
    EI: null,
    Td: 0.17685,
    Td2: 0.090643,
    TD1: null,
    TD2: null,
    y: 0.011671,
    z: 0.136828,
    Rmin: 0.125,
    external: {
      majorMax: 9.974,
      majorMin: 9.79715,
      pitchMax: 9.324481,
      pitchMin: 9.233838,
      minorMax: 8.920126,
      minorMin: 8.669813,
    },
    internal: null,
    interpretation: 'External d 9.797–9.974 mm · d₂ 9.234–9.324 mm.',
  },
  prose:
    'An external M10×1 thread with 5g6g class has major diameter limits 9.79715–9.974 mm and pitch diameter limits 9.233838–9.324481 mm (es = −0.026 mm).',
} as const;
