/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Session-flow estimate after elapsed seconds',
  inputs: {
    baseValue: 100,
    periodSeconds: 10,
    elapsedSeconds: 5,
    projection: 'session-flow' as const,
  },
  outputs: {
    ratePerSecond: 10,
    currentEstimate: 50,
  },
  prose:
    'A flow of 100 units every 10 seconds is 10 per second; after 5 elapsed seconds the session-flow estimate is 50.',
} as const;
