/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Breeding date to farrowing window',
  inputs: {
    breedingDate: '2024-01-01',
    farrowingDate: '',
    lastEdited: 'breedingDate' as const,
  },
  outputs: {
    breedingDateIso: '2024-01-01',
    farrowingDateIso: '2024-04-24',
    earliestDueIso: '2024-04-22',
    latestDueIso: '2024-04-30',
  },
  prose:
    'Breeding on 2024-01-01 yields a farrowing date of 2024-04-24 (+114 days), with a typical window from 2024-04-22 to 2024-04-30.',
} as const;
