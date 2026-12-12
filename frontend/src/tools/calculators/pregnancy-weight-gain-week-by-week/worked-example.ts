/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Normal BMI singleton week-by-week at term',
  inputs: {
    height: '165',
    heightUnit: 'cm' as const,
    weight: '60',
    weightUnit: 'kg' as const,
    week: '40',
    twins: false,
    chartUnits: 'metric' as const,
  },
  outputs: {
    bmi: 22.03856749311295,
    formattedBmi: '22.04',
    week: 40,
    seriesLength: 40,
    minGainKg: 11.5,
    maxGainKg: 16,
    minWeightKg: 71.5,
    maxWeightKg: 76,
    formattedMinGain: '11.5',
    formattedMaxGain: '16.0',
    formattedMinWeight: '71.5',
    formattedMaxWeight: '76.0',
  },
  prose:
    'At 165 cm and 60 kg (BMI 22.04), the week-by-week singleton series has 40 points and at week 40 recommends 11.5–16.0 kg gain (about 71.5–76.0 kg total weight).',
} as const;
