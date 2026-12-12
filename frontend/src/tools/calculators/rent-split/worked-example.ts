/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Split 30000 rent across three people in two bedrooms',
  inputs: {
    totalRent: 30000,
    peoplePerBedroom: [1, 2],
  },
  outputs: {
    totalPeople: 3,
    perPersonRent: 10000,
    bedroomShares: [10000, 20000],
  },
  prose:
    'A total rent of 30000 shared by three people (one in bedroom 1, two in bedroom 2) is 10000 per person, so the bedrooms pay 10000 and 20000.',
} as const;
