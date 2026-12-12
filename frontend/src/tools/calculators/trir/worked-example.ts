/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2 recordables in 2,000,000 hours',
  inputs: {
    injuries: 2,
    hoursWorked: 2000000,
  },
  outputs: {
    trir: 0.2,
    band: 'low' as const,
    formattedTrir: '0.20',
    interpretation:
      'TRIR 0.20 is in the illustrative “low” range (below 3). Fewer recordable cases relative to hours worked; not a guarantee of a hazard-free workplace. Compare with industry and historical baselines.',
  },
  prose:
    'With 2 recordable injuries in 2,000,000 hours worked, TRIR is 0.20, in the illustrative low range.',
} as const;
