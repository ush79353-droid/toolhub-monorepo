/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Stroke volume from CO 5 L/min and HR 100',
  inputs: {
    coLMin: 5,
    hrBpm: 100,
    heightCm: 180,
    weightKg: 80,
  },
  outputs: {
    strokeVolumeMl: 50,
    bsaM2: 2,
    cardiacIndex: 2.5,
    strokeVolumeIndex: 25,
    formattedSv: '50',
    formattedBsa: '2',
    formattedCi: '2.5',
    formattedSvi: '25',
  },
  prose:
    'With cardiac output 5 L/min, heart rate 100 bpm, height 180 cm and weight 80 kg, stroke volume is 50 mL, BSA is 2 m², cardiac index is 2.5 L/min/m², and stroke volume index is 25 mL/m².',
} as const;
