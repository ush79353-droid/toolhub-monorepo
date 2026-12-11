/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Aortic valve area by Gorlin formula',
  inputs: {
    coMlPerMin: 5000,
    heartRateBpm: 75,
    periodSecPerBeat: 0.3,
    meanGradientMmHg: 40,
    empiricK: 44.3,
  },
  outputs: {
    areaCm2: 0.7931471432576823,
    formattedArea: '0.79',
  },
  prose:
    'With cardiac output 5000 mL/min, heart rate 75 bpm, systolic period 0.3 s, and mean gradient 40 mmHg (K=44.3), the Gorlin aortic valve area is 0.79 cm².',
} as const;
