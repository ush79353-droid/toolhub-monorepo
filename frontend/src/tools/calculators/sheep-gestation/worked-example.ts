/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Lambing date from mating on 2024-01-01',
  inputs: {
    matingDate: '2024-01-01',
    lambingDate: '',
    lastEdited: 'matingDate' as const,
  },
  outputs: {
    matingDateIso: '2024-01-01',
    lambingDateIso: '2024-05-27',
    rangeStartIso: '2024-05-22',
    rangeEndIso: '2024-06-01',
    interpretation:
      'Mating 01/01/2024 → estimated lambing 05/27/2024 (+147 days). Typical window 05/22/2024–06/01/2024.',
  },
  prose:
    'Mating on 2024-01-01 estimates lambing on 2024-05-27 (+147 days), with a typical window from 2024-05-22 to 2024-06-01.',
} as const;
