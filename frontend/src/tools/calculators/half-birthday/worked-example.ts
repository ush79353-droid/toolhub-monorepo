/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Half-birthday six months after birth date',
  inputs: {
    birthIso: '2026-03-15',
  },
  outputs: {
    halfBirthday: '2026-09-15',
  },
  prose:
    'A birth date of March 15, 2026 has a half-birthday of September 15, 2026.',
} as const;
