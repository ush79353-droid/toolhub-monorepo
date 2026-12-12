/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Tapeti gestation from conception date',
  inputs: {
    rabbitTypeId: 'tapeti',
    conceptionDate: '2024-01-01',
    palpateDate: '',
    nestBoxDate: '',
    birthDate: '',
    lastEdited: 'conceptionDate' as const,
  },
  outputs: {
    conceptionDateIso: '2024-01-01',
    palpateDateIso: '2024-01-13',
    nestBoxDateIso: '2024-02-10',
    birthDateIso: '2024-02-12',
    gestationDays: 42,
  },
  prose:
    'A Tapeti conceived on 2024-01-01 has a 42-day gestation with birth on 2024-02-12, palpation on 2024-01-13, and nest box on 2024-02-10.',
} as const;
