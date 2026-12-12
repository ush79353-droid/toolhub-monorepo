/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '4×5 m rectangle room at 2.5 m height, no openings',
  inputs: {
    shape: 'rectangle' as const,
    wall1M: 4,
    wall2M: 5,
    ceilingHeightM: 2.5,
    doorCount: 0,
    windowCount: 0,
    doorAreaM2: 1.95,
    windowAreaM2: 1.11,
  },
  outputs: {
    perimeterM: 18,
    grossAreaM2: 45,
    openingsAreaM2: 0,
    wallFootageM2: 45,
    interpretation: 'Wall footage 45 m².',
  },
  prose:
    'A 4×5 m rectangular room with 2.5 m ceiling height and no doors or windows has 18 m perimeter and 45 m² of wall area.',
} as const;