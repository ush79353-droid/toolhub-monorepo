/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Expected infected at 2% archival prevalence',
  inputs: {
    locationId: 'archival-2pct',
    attendance: 100,
  },
  outputs: {
    expectedInfected: 2,
    prevalenceFraction: 0.02,
    prevalencePercent: 2,
    attendance: 100,
    status: 'ok',
    locationLabel: 'Archival example — 2% prevalence',
  },
  prose:
    'At an event of 100 people with an archival 2% prevalence, the expected number of infected attendees is 2.',
} as const;
