/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '8×10 in picture with 2 in mat and 0.75 in moulding',
  inputs: {
    frameType: 'picture' as const,
    unit: 'in' as const,
    contentWidth: 8,
    contentHeight: 10,
    contentDepth: 0,
    matLeft: 2,
    matRight: 2,
    matTop: 2,
    matBottom: 2,
    moulding: 0.75,
    pictureClearance: 0,
    matClearance: 0,
    frameClearance: 0,
    collageWidth: null,
    collageHeight: null,
    collageCount: null,
  },
  outputs: {
    openingWidth: 8,
    openingHeight: 10,
    matOuterWidth: 12,
    matOuterHeight: 14,
    outerWidth: 13.5,
    outerHeight: 15.5,
    perimeter: 58,
    pictureArea: 80,
  },
  prose:
    'An 8×10 in picture with 2 in mats all around and 0.75 in moulding has a 12×14 in mat outer and a 13.5×15.5 in outer frame.',
} as const;
