/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Korean age from birth year 2000 in 2026',
  inputs: {
    currentYear: 2026,
    birthYear: 2000,
  },
  outputs: {
    koreanAge: 27,
  },
  prose:
    'Born in 2000, in calendar year 2026 the traditional Korean age is 27.',
} as const;
