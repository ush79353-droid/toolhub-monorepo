/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hello Omega Calculators underline styles',
  inputs: {
    text: 'Hello Omega Calculators!',
    caseMode: 'original' as const,
    underlineSpacesOverride: false,
  },
  outputs: {
    characterCount: 24,
    wordCount: 3,
    continuous:
      'H̲e̲l̲l̲o̲ ̲O̲m̲e̲g̲a̲ ̲C̲a̲l̲c̲u̲l̲a̲t̲o̲r̲s̲!̲',
    separated:
      'H̲e̲l̲l̲o̲ O̲m̲e̲g̲a̲ C̲a̲l̲c̲u̲l̲a̲t̲o̲r̲s̲!̲',
  },
  prose:
    'The text “Hello Omega Calculators!” (24 characters, 3 words) gets continuous underline “H̲e̲l̲l̲o̲ ̲O̲m̲e̲g̲a̲ ̲C̲a̲l̲c̲u̲l̲a̲t̲o̲r̲s̲!̲” with spaces marked.',
} as const;