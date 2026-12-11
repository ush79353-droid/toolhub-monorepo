/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'All criteria scored zero',
  inputs: {
    appearance: 0,
    pulse: 0,
    grimace: 0,
    activity: 0,
    respiration: 0,
  },
  outputs: {
    total: 0,
    interpretation:
      'Score 0/10 — low in the classic educational framing; urgent clinical assessment.',
  },
  prose:
    'When appearance, pulse, grimace, activity, and respiration are each scored 0, the APGAR total is 0/10 (low; urgent clinical assessment).',
} as const;
