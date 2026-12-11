/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Epley 1RM from 100 kg × 5 reps',
  inputs: {
    lift: 'notSpecified' as const,
    weight: '100',
    unit: 'kg' as const,
    reps: '5',
    displayMode: 'percentages' as const,
  },
  outputs: {
    oneRm: 116.7,
    unit: 'kg' as const,
    methodLabel: 'Epley formula (lift not specified)',
  },
  prose:
    'Lifting 100 kg for 5 reps estimates a one-rep max of 116.7 kg with the Epley formula (lift not specified).',
} as const;
