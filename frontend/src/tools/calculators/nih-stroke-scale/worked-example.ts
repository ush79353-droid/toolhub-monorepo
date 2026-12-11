/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Moderate NIHSS total of 6',
  inputs: {
    loc1a: '1',
    loc1b: '1',
    loc1c: '0',
    gaze: '1',
    visual: '0',
    facial: '1',
    armLeft: '1',
    armRight: '0',
    legLeft: '1',
    legRight: '0',
    ataxia: '0',
    sensory: '0',
    language: '0',
    dysarthria: '0',
    extinction: '0',
  },
  outputs: {
    total: 6,
    bandLabel: 'Moderate stroke (5–15)',
  },
  prose:
    'With LOC 1a=1, 1b=1, gaze=1, facial=1, left arm=1, and left leg=1 (other items 0), the NIHSS total is 6 — moderate stroke (5–15).',
} as const;
