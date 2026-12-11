/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 full-time plus 5 part-time staff',
  inputs: {
    fullTimeEmployees: 10,
    fullTimeHours: 40,
    partTimeEmployees: 5,
    partTimeHours: 20,
  },
  outputs: {
    fte: 12.5,
    formattedFte: '12.5',
  },
  prose:
    'With 10 full-time employees at 40 hrs/week and 5 part-time employees at 20 hrs/week, the full-time equivalent is 12.5 FTE.',
} as const;
