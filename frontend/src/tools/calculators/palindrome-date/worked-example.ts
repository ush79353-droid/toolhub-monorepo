/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'DD-MM-YYYY palindrome in 2021',
  inputs: {
    startDate: '2021-01-01',
    endDate: '2021-12-31',
    dateFormat: 'DD-MM-YYYY' as const,
    yearFormat: 'FOUR_DIGIT' as const,
  },
  outputs: {
    totalCount: 1,
    iso: '2021-02-12',
    formattedDate: '12-02-2021',
    palindromeString: '12022021',
  },
  prose:
    'In 2021 with DD-MM-YYYY (4-digit year), there is 1 palindrome date: 12-02-2021 (digits 12022021).',
} as const;
