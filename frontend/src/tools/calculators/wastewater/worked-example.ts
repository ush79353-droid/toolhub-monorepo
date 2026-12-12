/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'BOD F/M with known aeration volume',
  inputs: {
    mode: 'fm' as const,
    demand: 'bod' as const,
    untreatedBodGL: '0.3',
    treatedBodGL: '0.1',
    effluentFlowM3d: '1000',
    volumeKnown: 'yes' as const,
    volumeM3: '500',
    fmBod: '0.4',
  },
  outputs: {
    primaryEffluentBodGL: 0.2,
    bodLoadKgD: 200,
    aerationVolumeM3: 500,
    fmBod: 0.4,
    mlvssBodGL: 1,
    mlvssBodKg: 500,
  },
  prose:
    'With 0.2 g/L effluent BOD at 1000 m³/d, F/M 0.4, and 500 m³ volume, the BOD load is 200 kg/d and MLVSS is 1 g/L (500 kg).',
} as const;