/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Texas kindergarten entry and graduation year',
  inputs: {
    birthDateIso: '2013-08-15',
    jurisdictionId: 'TX',
  },
  outputs: {
    kindergartenStartYear: 2018,
    highSchoolStartYear: 2027,
    graduationYear: 2031,
  },
  prose:
    'A child born August 15, 2013 in Texas is estimated to start kindergarten in 2018 and graduate high school in 2031.',
} as const;
