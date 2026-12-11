/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Adult epilepsy FDA label schedule',
  inputs: {
    indication: 'epilepsy' as const,
    ageYearsText: '30',
  },
  outputs: {
    indication: 'epilepsy' as const,
    indicationLabel: 'Epilepsy',
    ageYears: 30,
    scope: 'fda_labeled' as const,
    approvalNote:
      'FDA-approved adjunctive therapy for partial-onset seizures in patients 12 years and older.',
    doseLines: [
      'Starting dose: 300 mg three times daily (900 mg/day).',
      'Recommended maintenance: 300 mg to 600 mg three times daily (900–1800 mg/day).',
      'Higher totals (up to 2400–3600 mg/day) appear in clinical experience; individualize.',
      'Maximum interval between doses should not exceed 12 hours.',
    ],
    interpretation:
      'Adult/adolescent epilepsy label schedule shown for normal renal function. Apply FDA renal Table 1 when CrCl is reduced.',
  },
  prose:
    'For a 30-year-old with epilepsy, the FDA label starts at 300 mg three times daily (900 mg/day) with recommended maintenance of 300–600 mg three times daily (900–1800 mg/day).',
} as const;
