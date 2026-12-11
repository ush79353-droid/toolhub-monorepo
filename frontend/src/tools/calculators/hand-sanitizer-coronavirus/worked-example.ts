/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Home moderate need for 1 person over 10 days',
  inputs: {
    mode: 'need',
    outdoor: 'home',
    usage: 'moderate',
    bottleSize: '2oz',
    people: 1,
    days: 10,
  },
  outputs: {
    usesPerPersonPerDay: 2,
    needMl: 60,
    bottlesNeeded: 2,
  },
  prose:
    'One person at home with moderate usage for 10 days needs 60 mL of hand sanitizer (2 uses/day × 3 mL), or 2 bottles of the 2 oz (59 mL) size.',
} as const;
