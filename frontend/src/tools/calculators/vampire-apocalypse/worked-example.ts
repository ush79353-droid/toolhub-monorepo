/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Vampire Outbreak preset (5 years)',
  inputs: {
    scenarioId: 'vampire-outbreak' as const,
  },
  outputs: {
    initialH: 1650000000,
    initialV: 1,
    finalH: 2.823448253931085,
    finalV: 1611656726.3674119,
    crossoverYear: 2.5499999999999408,
    peakVYear: 3.2699999999998615,
  },
  prose:
    'The Vampire Outbreak preset starts at 1.65 billion humans and 1 vampire; after 5 years humans fall to about 2.82 while vampires reach about 1.61 billion, with populations crossing near year 2.55.',
} as const;