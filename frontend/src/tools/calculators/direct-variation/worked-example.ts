/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Solve y = kx for y',
  inputs: {
    y: null,
    x: 8,
    k: 12,
  },
  outputs: {
    solved: 'y' as const,
    y: 96,
    x: 8,
    k: 12,
    formattedY: '96',
    formattedX: '8',
    formattedK: '12',
    equation: '96 = 12 × 8',
  },
  prose:
    'When x = 8 and k = 12, direct variation y = kx gives y = 96 (96 = 12 × 8).',
} as const;
