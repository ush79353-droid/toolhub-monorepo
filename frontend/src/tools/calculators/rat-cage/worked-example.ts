/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '80×50×50 cm cage at 71 L per rat',
  inputs: {
    heightCm: '50',
    lengthCm: '80',
    widthCm: '50',
    spaceMode: '71' as const,
    customLitersPerRat: '',
  },
  outputs: {
    volumeL: 200,
    litersPerRat: 71,
    maxRats: 2,
    interpretation: '200 L cage can fit at most 2 rat(s) at 71 L each.',
  },
  prose:
    'An 80×50×50 cm cage is 200 L and fits at most 2 rats at 71 L each.',
} as const;
