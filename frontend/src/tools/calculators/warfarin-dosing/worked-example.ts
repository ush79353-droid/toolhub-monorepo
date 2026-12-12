/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'INR in target on 35 mg per week (goal 2–3)',
  inputs: {
    inrText: '2.5',
    doseText: '35',
    dosePeriod: 'wk' as const,
    targetRange: '2_3' as const,
    bleeding: 'none' as const,
  },
  outputs: {
    kind: 'in_range' as const,
    inr: 2.5,
    weeklyDoseMg: 35,
    statusHeadline: 'INR in target range',
  },
  prose:
    'With INR 2.5 on a weekly warfarin total of 35 mg and goal 2–3, the maintenance dose stays in range with no published percent adjustment.',
} as const;