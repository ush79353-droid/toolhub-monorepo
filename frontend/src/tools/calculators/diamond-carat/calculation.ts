/**
 * Diamond carat estimation — pure math (no React/Mongo/HTTP).
 */

import type {
  DiamondCaratResult,
  DiamondShape,
  GirdleThickness,
  LengthUnit,
} from './types';
import {
  DIAMOND_SHAPE_LABELS,
  DISCLAIMER,
  GIRDLE_FACTOR,
  GRAMS_PER_CARAT,
  MILLIGRAMS_PER_CARAT,
  MODEL_NOTE,
  SHAPE_COEFFICIENT,
} from './types';

const MM_PER: Record<LengthUnit, number> = {
  mm: 1,
  cm: 10,
  in: 25.4,
};

export function convertLengthToMm(value: number, unit: LengthUnit): number {
  return value * MM_PER[unit];
}

export function convertMmToLength(mm: number, unit: LengthUnit): number {
  return mm / MM_PER[unit];
}

export function convertLength(
  value: number,
  from: LengthUnit,
  to: LengthUnit
): number {
  return convertMmToLength(convertLengthToMm(value, from), to);
}

export function convertCaratsToGrams(carats: number): number {
  return carats * GRAMS_PER_CARAT;
}

export function convertCaratsToMilligrams(carats: number): number {
  return carats * MILLIGRAMS_PER_CARAT;
}

export function formatCarats(n: number): string {
  if (!Number.isFinite(n)) return '—';
  const s = n.toFixed(3);
  return s.replace(/\.?0+$/, '') || '0';
}

export function formatGrams(n: number): string {
  if (!Number.isFinite(n)) return '—';
  const s = n.toFixed(4);
  return s.replace(/\.?0+$/, '') || '0';
}

/** Round: diameter² × depth × 0.0061 × WC (GT/AF applied later). */
export function calculateRoundDiamondWeight(
  diameterMm: number,
  depthMm: number,
  weightCorrection = 1
): number {
  return (
    diameterMm *
    diameterMm *
    depthMm *
    SHAPE_COEFFICIENT.round *
    weightCorrection
  );
}

/** Fancy: L × W × D × coeff × WC (GT/AF applied later). */
export function calculateFancyDiamondWeight(
  shape: DiamondShape,
  lengthMm: number,
  widthMm: number,
  depthMm: number,
  weightCorrection = 1
): number {
  if (shape === 'round') {
    throw new Error('Use calculateRoundDiamondWeight for round');
  }
  return (
    lengthMm *
    widthMm *
    depthMm *
    SHAPE_COEFFICIENT[shape] *
    weightCorrection
  );
}

export function applyGirdleAndAdjustment(
  baseCarats: number,
  girdle: GirdleThickness,
  adjustmentFactor: number
): number {
  return baseCarats * GIRDLE_FACTOR[girdle] * adjustmentFactor;
}

export function calculateDiamondCarat(args: {
  shape: DiamondShape;
  diameterMm: number | null;
  lengthMm: number | null;
  widthMm: number | null;
  depthMm: number;
  girdle: GirdleThickness;
  weightCorrection: number;
  adjustmentFactor: number;
}): DiamondCaratResult {
  const {
    shape,
    diameterMm,
    lengthMm,
    widthMm,
    depthMm,
    girdle,
    weightCorrection,
    adjustmentFactor,
  } = args;

  let base: number;
  if (shape === 'round') {
    if (diameterMm == null) throw new Error('Missing diameter');
    base = calculateRoundDiamondWeight(
      diameterMm,
      depthMm,
      weightCorrection
    );
  } else {
    if (lengthMm == null || widthMm == null) {
      throw new Error('Missing length/width');
    }
    base = calculateFancyDiamondWeight(
      shape,
      lengthMm,
      widthMm,
      depthMm,
      weightCorrection
    );
  }

  const carats = applyGirdleAndAdjustment(base, girdle, adjustmentFactor);
  const grams = convertCaratsToGrams(carats);
  const milligrams = convertCaratsToMilligrams(carats);

  return {
    shape,
    shapeLabel: DIAMOND_SHAPE_LABELS[shape],
    diameterMm,
    lengthMm,
    widthMm,
    depthMm,
    coefficient: SHAPE_COEFFICIENT[shape],
    girdleFactor: GIRDLE_FACTOR[girdle],
    weightCorrection,
    adjustmentFactor,
    carats,
    grams,
    milligrams,
    caratLabel: `${formatCarats(carats)} ct`,
    gramLabel: `${formatGrams(grams)} g`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: DiamondCaratResult,
  pageUrl: string
): string {
  const dims =
    result.shape === 'round'
      ? `Diameter: ${result.diameterMm?.toFixed(3)} mm · Depth: ${result.depthMm.toFixed(3)} mm`
      : `Length: ${result.lengthMm?.toFixed(3)} mm · Width: ${result.widthMm?.toFixed(3)} mm · Depth: ${result.depthMm.toFixed(3)} mm`;

  return [
    'Diamond Carat Calculator — Omega Calculators',
    '',
    `Shape: ${result.shapeLabel}`,
    dims,
    `Estimated weight: ${result.caratLabel}`,
    `Grams: ${result.gramLabel}`,
    `GT (girdle): ${result.girdleFactor} · WC: ${result.weightCorrection} · AF: ${result.adjustmentFactor}`,
    `Coefficient: ${result.coefficient}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
