/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'C major I–V–vi–IV progression',
  inputs: {
    key: 'C',
    mode: 'major',
    roman: 'I - V - vi - IV',
  },
  outputs: {
    numeralsJoined: 'I – V – vi – IV',
    chordNames: ['C', 'G', 'Am', 'F'],
  },
  prose:
    'In C major, the I – V – vi – IV progression resolves to the chords C, G, Am, and F.',
} as const;
