/**
 * Shoelace length — pure geometric path engine (mm base).
 *
 * Criss-cross / over-under (same projected path):
 *   L_path = H + 2(N−1)√(H²+V²)
 *
 * Straight bar (alternating hidden verticals + N horizontals):
 *   L_path = N·H + (N−1)·V
 *
 * Ladder (N horizontals + both-side verticals):
 *   L_path = N·H + 2(N−1)·V
 *
 * L_total = L_path + F + optional eyelet allowance.
 */

import {
  STANDARD_LACE_LENGTHS_CM,
  type LacePoint,
  type LaceSegment,
  type LacingPattern,
  type LengthUnit,
  type ShoelaceResult,
} from './types';
import { LACING_PATTERN_LABELS } from './types';

export const MM_PER_CM = 10;
export const MM_PER_INCH = 25.4;
export const MM_PER_FOOT = 304.8;

export function convertLengthToMm(value: number, unit: LengthUnit): number {
  if (unit === 'mm') return value;
  if (unit === 'cm') return value * MM_PER_CM;
  if (unit === 'in') return value * MM_PER_INCH;
  return value * MM_PER_FOOT;
}

export function convertMmToLength(mm: number, unit: LengthUnit): number {
  if (unit === 'mm') return mm;
  if (unit === 'cm') return mm / MM_PER_CM;
  if (unit === 'in') return mm / MM_PER_INCH;
  return mm / MM_PER_FOOT;
}

export function convertLength(
  value: number,
  from: LengthUnit,
  to: LengthUnit,
): number {
  return convertMmToLength(convertLengthToMm(value, from), to);
}

export function fmt(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '—';
  const rounded = Number(n.toFixed(digits));
  if (Object.is(rounded, -0) || rounded === 0) return '0';
  return String(rounded);
}

export function formatMeasurement(
  mm: number,
  unit: LengthUnit,
  digits = 2,
): string {
  return `${fmt(convertMmToLength(mm, unit), digits)} ${unit}`;
}

export function calculateDiagonal(hMm: number, vMm: number): number {
  return Math.sqrt(hMm * hMm + vMm * vMm);
}

export function calculateSegmentLength(seg: LaceSegment): number {
  const dx = seg.end.x - seg.start.x;
  const dy = seg.end.y - seg.start.y;
  return Math.sqrt(dx * dx + dy * dy);
}

export function calculateLacingPathLength(segments: LaceSegment[]): number {
  let sum = 0;
  for (const s of segments) sum += calculateSegmentLength(s);
  return sum;
}

function point(
  x: number,
  y: number,
  side?: 'L' | 'R',
  index?: number,
): LacePoint {
  if (side != null && index != null) {
    return { x, y, eyelet: { side, index } };
  }
  return { x, y };
}

export function generateEyeletCoordinates(
  eyeletPairs: number,
  hMm: number,
  vMm: number,
): { left: LacePoint[]; right: LacePoint[] } {
  const left: LacePoint[] = [];
  const right: LacePoint[] = [];
  for (let i = 0; i < eyeletPairs; i++) {
    const y = i * vMm;
    left.push(point(0, y, 'L', i));
    right.push(point(hMm, y, 'R', i));
  }
  return { left, right };
}

function classify(
  a: LacePoint,
  b: LacePoint,
): 'horizontal' | 'vertical' | 'diagonal' {
  const dx = Math.abs(b.x - a.x);
  const dy = Math.abs(b.y - a.y);
  if (dy < 1e-9) return 'horizontal';
  if (dx < 1e-9) return 'vertical';
  return 'diagonal';
}

function seg(a: LacePoint, b: LacePoint): LaceSegment {
  return { start: a, end: b, type: classify(a, b) };
}

/**
 * Bottom horizontal + crossed diagonals on each of N−1 row steps.
 * Length = H + 2(N−1)√(H²+V²).
 */
export function generateCrissCrossPath(
  eyeletPairs: number,
  hMm: number,
  vMm: number,
): LaceSegment[] {
  const { left, right } = generateEyeletCoordinates(eyeletPairs, hMm, vMm);
  const segments: LaceSegment[] = [seg(left[0]!, right[0]!)];
  for (let i = 0; i < eyeletPairs - 1; i++) {
    segments.push(seg(left[i]!, right[i + 1]!));
    segments.push(seg(right[i]!, left[i + 1]!));
  }
  return segments;
}

/** Same projected geometry as criss-cross; threading over/under differs. */
export function generateOverUnderPath(
  eyeletPairs: number,
  hMm: number,
  vMm: number,
): LaceSegment[] {
  return generateCrissCrossPath(eyeletPairs, hMm, vMm);
}

/**
 * N visible horizontals + (N−1) alternating hidden verticals.
 * Length = N·H + (N−1)·V.
 */
export function generateStraightBarPath(
  eyeletPairs: number,
  hMm: number,
  vMm: number,
): LaceSegment[] {
  const { left, right } = generateEyeletCoordinates(eyeletPairs, hMm, vMm);
  const segments: LaceSegment[] = [];
  for (let i = 0; i < eyeletPairs; i++) {
    segments.push(seg(left[i]!, right[i]!));
  }
  for (let i = 0; i < eyeletPairs - 1; i++) {
    if (i % 2 === 0) {
      segments.push(seg(right[i]!, right[i + 1]!));
    } else {
      segments.push(seg(left[i]!, left[i + 1]!));
    }
  }
  return segments;
}

/**
 * N horizontals + verticals on both columns.
 * Length = N·H + 2(N−1)·V.
 */
export function generateLadderPath(
  eyeletPairs: number,
  hMm: number,
  vMm: number,
): LaceSegment[] {
  const { left, right } = generateEyeletCoordinates(eyeletPairs, hMm, vMm);
  const segments: LaceSegment[] = [];
  for (let i = 0; i < eyeletPairs; i++) {
    segments.push(seg(left[i]!, right[i]!));
  }
  for (let i = 0; i < eyeletPairs - 1; i++) {
    segments.push(seg(left[i]!, left[i + 1]!));
    segments.push(seg(right[i]!, right[i + 1]!));
  }
  return segments;
}

export function generateLacePath(
  pattern: LacingPattern,
  eyeletPairs: number,
  hMm: number,
  vMm: number,
): LaceSegment[] {
  if (pattern === 'criss-cross') {
    return generateCrissCrossPath(eyeletPairs, hMm, vMm);
  }
  if (pattern === 'straight-bar') {
    return generateStraightBarPath(eyeletPairs, hMm, vMm);
  }
  if (pattern === 'ladder') {
    return generateLadderPath(eyeletPairs, hMm, vMm);
  }
  return generateOverUnderPath(eyeletPairs, hMm, vMm);
}

/** Smallest standard length (mm) ≥ estimate, or null if above list. */
export function calculateRecommendedLaceLength(
  totalLengthMm: number,
): { mm: number; cm: number } | null {
  for (const cm of STANDARD_LACE_LENGTHS_CM) {
    const mm = cm * MM_PER_CM;
    if (mm + 1e-9 >= totalLengthMm) return { mm, cm };
  }
  return null;
}

export function calculateTotalLaceLength(
  pathMm: number,
  freeEndMm: number,
  eyeletAllowanceMm = 0,
): number {
  return pathMm + Math.max(0, freeEndMm) + Math.max(0, eyeletAllowanceMm);
}

export function calculateShoelaceLength(args: {
  pattern: LacingPattern;
  eyeletPairs: number;
  horizontalMm: number;
  verticalMm: number;
  freeEndMm: number;
  eyeletAllowanceMm?: number;
}): ShoelaceResult {
  const {
    pattern,
    eyeletPairs,
    horizontalMm,
    verticalMm,
    freeEndMm,
    eyeletAllowanceMm = 0,
  } = args;

  const segments = generateLacePath(
    pattern,
    eyeletPairs,
    horizontalMm,
    verticalMm,
  );
  const lacingPathMm = calculateLacingPathLength(segments);
  const allowance = Math.max(0, eyeletAllowanceMm);
  const totalLengthMm = calculateTotalLaceLength(
    lacingPathMm,
    freeEndMm,
    allowance,
  );
  const diagonalMm = calculateDiagonal(horizontalMm, verticalMm);
  const recommended = calculateRecommendedLaceLength(totalLengthMm);

  const warnings: string[] = [];
  if (freeEndMm === 0) {
    warnings.push(
      'Free-end allowance is 0 — the lace may be too short to tie a knot or bow.',
    );
  }
  if (pattern === 'over-under') {
    warnings.push(
      'Over-under uses the same projected path as criss-cross; extra length from eyelet wraps is not modeled.',
    );
  }
  if (!recommended) {
    warnings.push(
      'Estimated length exceeds the largest standard lace in our list (240 cm). Consider a custom length.',
    );
  }

  const formulaSteps: string[] = [
    `Pattern: ${LACING_PATTERN_LABELS[pattern]}`,
    `N = ${eyeletPairs} eyelet pairs`,
    `H = ${fmt(horizontalMm, 2)} mm, V = ${fmt(verticalMm, 2)} mm`,
    `Diagonal D = √(H²+V²) = ${fmt(diagonalMm, 3)} mm`,
    `L_path = ${fmt(lacingPathMm, 2)} mm (${segments.length} segments)`,
    `F = ${fmt(freeEndMm, 2)} mm (combined free ends)`,
  ];
  if (allowance > 0) {
    formulaSteps.push(`Extra eyelet allowance = ${fmt(allowance, 2)} mm`);
  }
  formulaSteps.push(`L_total = ${fmt(totalLengthMm, 2)} mm`);

  const explanation =
    `Idealized geometric path for ${LACING_PATTERN_LABELS[pattern].toLowerCase()} ` +
    `with ${eyeletPairs} eyelet pairs. Does not model lace thickness, knot bulk, ` +
    `shoe depth, or friction — treat as an estimate, then buy the recommended ` +
    `standard length that meets or exceeds it.`;

  return {
    pattern,
    eyeletPairs,
    horizontalMm,
    verticalMm,
    freeEndMm,
    eyeletAllowanceMm: allowance,
    lacingPathMm,
    totalLengthMm,
    recommendedStandardMm: recommended?.mm ?? null,
    recommendedStandardCm: recommended?.cm ?? null,
    diagonalMm,
    segments,
    formulaSteps,
    explanation,
    warnings,
  };
}
