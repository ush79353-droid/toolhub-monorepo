/**
 * mm → carat estimation — reuses verified diamond-carat formulas.
 */

import {
  applyGirdleAndAdjustment,
  calculateFancyDiamondWeight,
  calculateRoundDiamondWeight,
  convertCaratsToGrams,
  convertCaratsToMilligrams,
  convertLength,
  convertLengthToMm,
  convertMmToLength,
  formatCarats,
  formatGrams,
} from '../diamond-carat/calculation';
import { DIAMOND_SHAPE_LABELS, GIRDLE_FACTOR, SHAPE_COEFFICIENT } from './types';
import type { DiamondShape, GirdleThickness, MmToCaratResult } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export {
  calculateFancyDiamondWeight,
  calculateRoundDiamondWeight,
  convertCaratsToGrams,
  convertCaratsToMilligrams,
  convertLength,
  convertLengthToMm,
  convertMmToLength,
  formatCarats,
  formatGrams,
};

export function calculateMmToCarat(args: {
  shape: DiamondShape;
  diameterMm: number | null;
  lengthMm: number | null;
  widthMm: number | null;
  depthMm: number;
  girdle: GirdleThickness;
  shapeCorrection: number;
}): MmToCaratResult {
  const {
    shape,
    diameterMm,
    lengthMm,
    widthMm,
    depthMm,
    girdle,
    shapeCorrection,
  } = args;

  let base: number;
  if (shape === 'round') {
    if (diameterMm == null) throw new Error('Missing diameter');
    base = calculateRoundDiamondWeight(diameterMm, depthMm, 1);
  } else {
    if (lengthMm == null || widthMm == null) {
      throw new Error('Missing length/width');
    }
    base = calculateFancyDiamondWeight(
      shape,
      lengthMm,
      widthMm,
      depthMm,
      1
    );
  }

  // Single shape/weight correction (brief) — AF fixed at 1 so correction is not applied twice.
  const carats = applyGirdleAndAdjustment(base, girdle, shapeCorrection);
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
    shapeCorrection,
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
  result: MmToCaratResult,
  pageUrl: string
): string {
  const dims =
    result.shape === 'round'
      ? `Diameter: ${result.diameterMm?.toFixed(3)} mm · Depth: ${result.depthMm.toFixed(3)} mm`
      : `Length: ${result.lengthMm?.toFixed(3)} mm · Width: ${result.widthMm?.toFixed(3)} mm · Depth: ${result.depthMm.toFixed(3)} mm`;

  return [
    'mm to carat conversion — Omega Calculators',
    '',
    `Shape: ${result.shapeLabel}`,
    dims,
    `Estimated weight: ${result.caratLabel}`,
    `Grams: ${result.gramLabel}`,
    `Girdle factor: ${result.girdleFactor} · Shape/weight correction: ${result.shapeCorrection}`,
    `Coefficient: ${result.coefficient}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
