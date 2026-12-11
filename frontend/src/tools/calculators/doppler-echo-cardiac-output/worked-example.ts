/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'LVOT diameter 2 cm, VTI 20 cm, HR 80',
  inputs: {
    heightCm: null,
    weightKg: null,
    heartRateBpm: 80,
    lvotDiameterCm: 2,
    lvotVtiCm: 20,
  },
  outputs: {
    bsaM2: null,
    lvotAreaCm2: 3.141592653589793,
    strokeVolumeMl: 62.83185307179586,
    cardiacOutputLPerMin: 5.026548245743669,
    cardiacIndexLPerMinM2: null,
    formattedBsa: '',
    formattedLvotArea: '3.1416',
    formattedStrokeVolume: '62.83',
    formattedCo: '5.03',
    formattedCi: '',
    explanation:
      'LVOT area = π×(d/2)² = 3.1416 cm². SV = area×VTI = 62.83 mL. CO = SV×HR/1000 = 5.03 L/min.',
  },
  prose:
    'With LVOT diameter 2 cm, VTI 20 cm, and heart rate 80 bpm, stroke volume is about 62.83 mL and cardiac output is about 5.03 L/min.',
} as const;
