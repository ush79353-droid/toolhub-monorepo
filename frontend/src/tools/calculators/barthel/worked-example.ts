/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Maximum independence Barthel score',
  inputs: {
    feeding: 10,
    bathing: 5,
    grooming: 5,
    dressing: 10,
    bowelControl: 10,
    bladderControl: 10,
    toiletUse: 10,
    transfers: 15,
    mobility: 15,
    stairs: 10,
  },
  outputs: {
    total: 100,
    band: 'independent' as const,
    bandLabel: 'Independent',
  },
  prose:
    'With all ten ADL items scored at full independence, the Barthel Index total is 100 (Independent).',
} as const;
