/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'PISA radius 1 cm, Vr 40, Vmax 500, VTI 100',
  inputs: {
    radiusCm: 1,
    alphaDeg: 180,
    vrCmPerS: 40,
    vmaxCmPerS: 500,
    vtiCm: 100,
  },
  outputs: {
    pisaCm2: 6.283185307179586,
    vfrMlPerS: 251.32741228718345,
    orificeCm2: 0.5026548245743669,
    eroaMm2: 50.2654824574367,
    rvolMl: 50.2654824574367,
  },
  prose:
    'With PISA radius 1 cm, α 180°, Vr 40 cm/s, Vmax 500 cm/s, and VTI 100 cm, PISA is 6.283185307179586 cm², VFR 251.32741228718345 mL/s, orifice 0.5026548245743669 cm² (50.2654824574367 mm²), and regurgitant volume 50.2654824574367 mL.',
} as const;
