/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'ChatGPT daily water footprint for one user',
  inputs: {
    modelId: 'chatgpt',
    queriesPerDay: '8',
    userScale: 'you',
  },
  outputs: {
    users: 1,
    waterMlPerDay: 302.48,
    energyWhPerDay: 81.92,
    showersPerYear: 1.2276,
    bottlesPerYear: 220.96,
  },
  prose:
    'Eight ChatGPT queries per day for one user use about 302.48 mL of water and 81.92 Wh of energy daily.',
} as const;
