/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Glitch “Hi” at intensity 50 with seed 42',
  inputs: {
    text: 'Hi',
    intensity: 50,
    above: true,
    middle: false,
    below: false,
    style: 'custom' as const,
    preserveSpaces: true,
    decoratePunctuation: false,
    preserveLineBreaks: true,
    seed: 42,
  },
  outputs: {
    output: 'Hͩ̽̌ͪͤ̎̈̾i̍̂̈ͦ̿́̇ͨ',
    marksAdded: 16,
    truncatedByOutputLimit: false,
  },
  prose:
    'Glitching “Hi” at intensity 50 with seed 42 (above marks only) yields “Hͩ̽̌ͪͤ̎̈̾i̍̂̈ͦ̿́̇ͨ” with 16 combining marks added.',
} as const;
