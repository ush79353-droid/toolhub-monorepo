/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Omni sample trench with Sch40 4″ pipe',
  inputs: {
    withPerforatedPipe: true,
    fabric: 'none' as const,
    trenchWidthCm: 25.4,
    trenchDepthCm: 30.48,
    trenchLengthM: 6.096,
    outsideDiameterCm: 11.43,
    standardPipeLengthM: 3,
    gravelWastePercent: 0,
    fabricOverlapCm: 30,
  },
  outputs: {
    trenchVolumeM3: 0.471947,
    gravelVolumeM3: 0.409394,
    pipeLengthM: 6.096331,
    pipesNeeded: 3,
    fabricAreaM2: 0,
    outsideDiameterCm: 11.43,
    interpretation:
      'Gravel 0.409 m³; trench 0.472 m³; pipe 6.096 m → 3 pcs.',
  },
  prose:
    'A 25.4 cm × 30.48 cm × 6.096 m trench with Sch40 4″ pipe (11.43 cm OD) needs about 0.409394 m³ of gravel and 3 pipe pieces.',
} as const;
