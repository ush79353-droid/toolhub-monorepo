/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '70 kg Activase AIS labeled dose',
  inputs: {
    weightText: '70',
    weightUnit: 'kg' as const,
  },
  outputs: {
    weightKg: 70,
    totalDoseMg: 63,
    bolusMg: 6.300000000000001,
    infusionMg: 56.7,
    cappedAtMax: false,
    statusHeadline: 'Labeled total dose',
    statusDetail:
      '70 kg × 0.9 mg/kg = 63 mg (bolus 6.3 mg over 1 min; infusion 56.7 mg over 60 min). Educational only — not an eligibility decision.',
  },
  prose:
    'For a 70 kg patient, the labeled Activase AIS total dose is 63 mg (bolus 6.3 mg over 1 minute; infusion 56.7 mg over 60 minutes).',
} as const;
