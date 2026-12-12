/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Average tenure from combined service years',
  inputs: {
    employeeCount: 100,
    combinedDuration: 650,
    unit: 'years' as const,
  },
  outputs: {
    averageYears: 6.5,
    display: '6.5',
  },
  prose:
    'With 100 employees and a combined 650 years of service, average tenure is 6.5 years.',
} as const;
