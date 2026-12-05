/**
 * Diamond carat-weight estimation — pure math, no React/Mongo/HTTP.
 */

import type {
  CaratWeightResult,
  CuletSize,
  DiamondShape,
  GirdleThickness,
  LengthUnit,
} from './types';
import {
  CULET_FACTOR,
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

export function convertGramsToCarats(grams: number): number {
  return grams / GRAMS_PER_CARAT;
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

export function calculateRoundDiamondWeight(
  diameterMm: number,
  depthMm: number,
  correctionFactor = 1
): number {
  return (
    diameterMm *
    diameterMm *
    depthMm *
    SHAPE_COEFFICIENT.round *
    correctionFactor
  );
}

export function calculateFancyDiamondWeight(
  shape: DiamondShape,
  lengthMm: number,
  widthMm: number,
  depthMm: number,
  correctionFactor = 1
): number {
  const coeff = SHAPE_COEFFICIENT[shape];
  return lengthMm * widthMm * depthMm * coeff * correctionFactor;
}

export function applyAdjustments(
  baseCarats: number,
  girdle: GirdleThickness,
  culet: CuletSize
): number {
  return baseCarats * GIRDLE_FACTOR[girdle] * CULET_FACTOR[culet];
}

export function calculateDiamondWeight(args: {
  shape: DiamondShape;
  diameterMm: number | null;
  lengthMm: number | null;
  widthMm: number | null;
  depthMm: number;
  girdle: GirdleThickness;
  culet: CuletSize;
  correctionFactor: number;
}): CaratWeightResult {
  const {
    shape,
    diameterMm,
    lengthMm,
    widthMm,
    depthMm,
    girdle,
    culet,
    correctionFactor,
  } = args;

  let base: number;
  if (shape === 'round') {
    if (diameterMm == null) throw new Error('Missing diameter');
    base = calculateRoundDiamondWeight(
      diameterMm,
      depthMm,
      correctionFactor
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
      correctionFactor
    );
  }

  const carats = applyAdjustments(base, girdle, culet);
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
    culetFactor: CULET_FACTOR[culet],
    correctionFactor,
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
  result: CaratWeightResult,
  pageUrl: string
): string {
  const dims =
    result.shape === 'round'
      ? `Diameter: ${result.diameterMm?.toFixed(3)} mm · Depth: ${result.depthMm.toFixed(3)} mm`
      : `Length: ${result.lengthMm?.toFixed(3)} mm · Width: ${result.widthMm?.toFixed(3)} mm · Depth: ${result.depthMm.toFixed(3)} mm`;

  return [
    'Carat Weight Calculator — Omega Calculators',
    '',
    `Shape: ${result.shapeLabel}`,
    dims,
    `Estimated carat weight: ${result.caratLabel}`,
    `Weight in grams: ${result.gramLabel}`,
    `Milligrams: ${formatCarats(result.milligrams)} mg`,
    `Girdle factor: ${result.girdleFactor} · Culet factor: ${result.culetFactor} · Correction: ${result.correctionFactor}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
