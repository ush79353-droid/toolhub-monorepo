/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'U.S. full-time paid days off norms',
  inputs: {
    country: 'us' as const,
    contract: 'full-time' as const,
  },
  outputs: {
    segments: [
      {
        text: 'In the U.S., workers are not legally entitled to any paid holiday at all. However, in reality, most US employers offer around ',
      },
      {
        text: '10 to 15 paid-off days',
        emphasis: true,
      },
      {
        text: ' to their full-time workers.',
      },
    ],
    disclaimer:
      'Educational summary only; not legal advice. Rules vary by contract wording, worker status, and local law; check official guidance or a qualified adviser.',
  },
  prose:
    'In the U.S., full-time workers are not legally entitled to paid holiday, but most employers offer around 10 to 15 paid-off days.',
} as const;
