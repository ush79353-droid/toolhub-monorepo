/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Semitones from 432 Hz to 440 Hz',
  inputs: {
    frequency1: '432',
    frequency2: '440',
  },
  outputs: {
    frequency1Hz: 432,
    frequency2Hz: 440,
    ratio: 1.0185185185185186,
    semitones: 0.31766653633429415,
    cents: 31.766653633429417,
    semitonesLabel: '0.31767 st',
    centsLabel: '31.767 cent',
    direction: 'up' as const,
  },
  prose:
    'From 432 Hz to 440 Hz the interval is 0.31766653633429415 semitones (31.766653633429417 cents), labeled 0.31767 st / 31.767 cent upward.',
} as const;
