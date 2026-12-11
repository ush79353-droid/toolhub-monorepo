/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'CIWA-Ar sample: nausea 4, tremor 4',
  inputs: {
    nausea: 4,
    tremor: 4,
    sweats: 0,
    anxiety: 0,
    agitation: 0,
    tactile: 0,
    auditory: 0,
    visual: 0,
    headache: 0,
    orientation: 0,
  },
  outputs: {
    total: 8,
    maxTotal: 67,
    assessedCount: 10,
    allAssessed: true,
    band: 'low',
    formattedTotal: '8',
  },
  prose:
    'With nausea scored 4 and tremor scored 4 (other items 0), the CIWA-Ar total is 8 out of 67, in the educational low-severity band (<10).',
} as const;
