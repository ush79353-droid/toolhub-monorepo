/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Cat due date from mating date',
  inputs: {
    matingDateIso: '2024-01-01',
  },
  outputs: {
    dueDateIso: '2024-03-04',
    earliestIso: '2024-02-28',
    latestIso: '2024-03-12',
    dueDateLabel: '03/04/2024',
    rangeLabel: '02/28/2024 – 03/12/2024',
    interpretation:
      'Typical due date 03/04/2024 (mating + 63 days). Expected window 02/28/2024 to 03/12/2024.',
  },
  prose:
    'Mating on 2024-01-01 gives a typical due date of 03/04/2024 (window 02/28/2024 – 03/12/2024).',
} as const;
