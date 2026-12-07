/**
 * Hole volume (Omni Hole Volume Calculator).
 * Circular: V = π r² h (cm → m³ via /1e6)
 * Rectangular: V = L × W × h
 * Post concrete: V × (1 + waste%) × posts
 * FAQ: r=10 cm, h=50 cm → 0.015708 m³; ×2 ×1.07 → 0.033615 m³
 * Source: https://www.omnicalculator.com/construction/hole-volume
 */

import type { HoleShape, HoleVolumeResult } from './types';

export const SOURCE_NOTE =
  'Omni hole volume: cylinder πr²h and rectangular L×W×h; post concrete adds waste×count.';

export const DISCLAIMER =
  'Educational excavation/concrete estimate. Verify field measurements.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function circularHoleVolumeM3(depthCm: number, radiusCm: number): number {
  if (!(depthCm > 0) || !(radiusCm > 0)) {
    throw new Error('Circular depth and radius must be positive.');
  }
  return (Math.PI * radiusCm * radiusCm * depthCm) / 1_000_000;
}

export function rectangularHoleVolumeM3(
  depthCm: number,
  lengthCm: number,
  widthCm: number,
): number {
  if (!(depthCm > 0) || !(lengthCm > 0) || !(widthCm > 0)) {
    throw new Error('Rectangular dimensions must be positive.');
  }
  return (lengthCm * widthCm * depthCm) / 1_000_000;
}

export function calculateHoleVolume(input: {
  circDepthCm?: number | null;
  circRadiusCm?: number | null;
  rectDepthCm?: number | null;
  rectLengthCm?: number | null;
  rectWidthCm?: number | null;
  postShape: HoleShape;
  wastePct: number;
  postCount?: number | null;
}): HoleVolumeResult {
  if (input.wastePct < 0) throw new Error('Waste must be non-negative.');

  let circVolumeM3: number | null = null;
  if (
    input.circDepthCm != null &&
    input.circRadiusCm != null &&
    input.circDepthCm > 0 &&
    input.circRadiusCm > 0
  ) {
    circVolumeM3 = circularHoleVolumeM3(input.circDepthCm, input.circRadiusCm);
  }

  let rectVolumeM3: number | null = null;
  if (
    input.rectDepthCm != null &&
    input.rectLengthCm != null &&
    input.rectWidthCm != null &&
    input.rectDepthCm > 0 &&
    input.rectLengthCm > 0 &&
    input.rectWidthCm > 0
  ) {
    rectVolumeM3 = rectangularHoleVolumeM3(
      input.rectDepthCm,
      input.rectLengthCm,
      input.rectWidthCm,
    );
  }

  const postHoleVolumeM3 =
    input.postShape === 'circular' ? circVolumeM3 : rectVolumeM3;

  let concreteVolumeM3: number | null = null;
  const postCount = input.postCount ?? null;
  if (
    postHoleVolumeM3 != null &&
    postCount != null &&
    postCount > 0
  ) {
    concreteVolumeM3 =
      postHoleVolumeM3 * (1 + input.wastePct / 100) * postCount;
  }

  const parts: string[] = [];
  if (circVolumeM3 != null) parts.push(`circ ${round(circVolumeM3, 6)} m³`);
  if (rectVolumeM3 != null) parts.push(`rect ${round(rectVolumeM3, 6)} m³`);
  if (concreteVolumeM3 != null) {
    parts.push(`concrete ${round(concreteVolumeM3, 6)} m³`);
  }

  return {
    circVolumeM3: circVolumeM3 == null ? null : round(circVolumeM3, 6),
    rectVolumeM3: rectVolumeM3 == null ? null : round(rectVolumeM3, 6),
    postHoleVolumeM3:
      postHoleVolumeM3 == null ? null : round(postHoleVolumeM3, 6),
    wastePct: round(input.wastePct, 4),
    postCount: postCount == null ? 0 : postCount,
    concreteVolumeM3:
      concreteVolumeM3 == null ? null : round(concreteVolumeM3, 6),
    interpretation: parts.length ? parts.join(' · ') : 'Enter hole dimensions.',
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
