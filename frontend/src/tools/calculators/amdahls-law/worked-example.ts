/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '90% parallel on 4 processors',
  inputs: {
    parallelFraction: 0.9,
    processors: 4,
    originalTime: 100,
    timeUnit: 's',
    seqOptEnabled: false,
    seqOptFactor: 1,
    multiEnabled: false,
    portions: [] as const,
  },
  outputs: {
    sequentialFraction: 0.1,
    speedup: 3.07692307692,
    maxSpeedup: 10,
    improvedTime: 32.5,
    timeReductionPercent: 67.5,
    performanceImprovementPercent: 207.692307692,
    displaySpeedup: '3.0769231×',
    displayMaxSpeedup: '10×',
    displayImprovedTime: '32.5 s',
    displayTimeReduction: '67.5%',
    displayPerfImprovement: '207.69231%',
  },
  prose:
    'With 90% of a 100 s workload parallelized on 4 processors, Amdahl’s Law gives a speedup of 3.0769231× (improved time 32.5 s, 67.5% time reduction); the maximum speedup as N → ∞ is 10×.',
} as const;
