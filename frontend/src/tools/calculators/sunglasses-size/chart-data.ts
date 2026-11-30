/**
 * Omega sunglasses size chart (v1) — approximate retail frame-width bands.
 * Not a universal optical standard; brands and styles vary widely.
 */

import type { FaceShape, FrameSize, FrameSizeRow } from './types';

export const CHART_SOURCE =
  'Omega sunglasses chart v1 (2026-11): approximate retail overall-frame-width bands with typical lens/bridge/temple windows. Brands and styles vary — always try on or check the maker chart.';

export const CHART_VERSION = 'omega-sunglasses-v1-2026-11';

export const FRAME_SIZE_CHART: readonly FrameSizeRow[] = [
  {
    size: 'XS',
    label: 'Extra small',
    frameWidthMinMm: 115,
    frameWidthMaxMm: 124,
    lensWidthMinMm: 45,
    lensWidthMaxMm: 49,
    bridgeMinMm: 14,
    bridgeMaxMm: 17,
    templeMinMm: 130,
    templeMaxMm: 135,
  },
  {
    size: 'S',
    label: 'Small',
    frameWidthMinMm: 125,
    frameWidthMaxMm: 130,
    lensWidthMinMm: 49,
    lensWidthMaxMm: 51,
    bridgeMinMm: 16,
    bridgeMaxMm: 18,
    templeMinMm: 135,
    templeMaxMm: 140,
  },
  {
    size: 'M',
    label: 'Medium',
    frameWidthMinMm: 131,
    frameWidthMaxMm: 139,
    lensWidthMinMm: 52,
    lensWidthMaxMm: 54,
    bridgeMinMm: 17,
    bridgeMaxMm: 19,
    templeMinMm: 140,
    templeMaxMm: 145,
  },
  {
    size: 'L',
    label: 'Large',
    frameWidthMinMm: 140,
    frameWidthMaxMm: 148,
    lensWidthMinMm: 55,
    lensWidthMaxMm: 57,
    bridgeMinMm: 18,
    bridgeMaxMm: 20,
    templeMinMm: 145,
    templeMaxMm: 150,
  },
  {
    size: 'XL',
    label: 'Extra large',
    frameWidthMinMm: 149,
    frameWidthMaxMm: 160,
    lensWidthMinMm: 58,
    lensWidthMaxMm: 62,
    bridgeMinMm: 19,
    bridgeMaxMm: 22,
    templeMinMm: 150,
    templeMaxMm: 155,
  },
];

export const FACE_SHAPE_STYLES: Record<FaceShape, readonly string[]> = {
  oval: [
    'Rectangular frames',
    'Aviator styles',
    'Wayfarer-inspired frames',
  ],
  round: [
    'Rectangular frames',
    'Angular / square frames',
    'Geometric styles',
  ],
  square: [
    'Round frames',
    'Oval frames',
    'Softer curved styles',
  ],
  oblong: [
    'Taller lens designs',
    'Oversized frames',
    'Some aviator styles',
  ],
  heart: [
    'Oval frames',
    'Lightweight frames',
    'Softly rounded styles',
  ],
  diamond: [
    'Oval frames',
    'Cat-eye styles',
    'Rimless or soft contours',
  ],
  triangle: [
    'Browline-inspired frames',
    'Cat-eye styles',
    'Frames with a stronger upper line',
  ],
};

export function getFrameSizeChart(): readonly FrameSizeRow[] {
  return FRAME_SIZE_CHART;
}

export function getStylesForShape(shape: FaceShape): readonly string[] {
  return FACE_SHAPE_STYLES[shape];
}

export function findSizeByFrameWidth(
  frameWidthMm: number,
): FrameSizeRow | null {
  const chart = getFrameSizeChart();
  for (const row of chart) {
    if (
      frameWidthMm + 1e-9 >= row.frameWidthMinMm &&
      frameWidthMm - 1e-9 <= row.frameWidthMaxMm
    ) {
      return row;
    }
  }
  const first = chart[0]!;
  const last = chart[chart.length - 1]!;
  if (frameWidthMm < first.frameWidthMinMm) return first;
  if (frameWidthMm > last.frameWidthMaxMm) return last;
  return null;
}

export function recommendSizeFromFaceWidth(
  faceWidthMm: number,
): FrameSizeRow | null {
  // Prefer a frame near temple/face width (Omega heuristic, not a lab law).
  return findSizeByFrameWidth(faceWidthMm);
}

export type { FrameSize };
