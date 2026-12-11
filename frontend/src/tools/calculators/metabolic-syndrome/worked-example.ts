/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Three ATP III risk factors checked',
  inputs: {
    sex: '' as const,
    waistObesity: true,
    elevatedTriglycerides: true,
    lowHdl: true,
    elevatedBloodPressure: false,
    elevatedFastingGlucose: false,
  },
  outputs: {
    criteriaMet: 3,
    criteriaTotal: 5,
    band: 'meetsDefinition' as const,
    headline:
      '3 of 5 criteria checked — meets the consensus ≥3-of-5 screening pattern',
  },
  prose:
    'Checking waist obesity, elevated triglycerides, and low HDL yields 3 of 5 ATP III / AHA–NHLBI criteria and meets the consensus ≥3-of-5 metabolic syndrome screening pattern.',
} as const;
