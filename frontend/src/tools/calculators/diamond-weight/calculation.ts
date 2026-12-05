/**
 * Diamond weight estimation — reuses verified diamond-carat formulas.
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
import {
  DIAMOND_SHAPE_LABELS,
  DISCLAIMER,
  GIRDLE_FACTOR,
  MODEL_NOTE,
  SHAPE_COEFFICIENT,
} from './types';
import type { DiamondShape, DiamondWeightResult, GirdleThickness } from './types';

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
  applyGirdleAndAdjustment,
};

export function calculateDiamondWeight(args: {
  shape: DiamondShape;
  diameterMm: number | null;
  lengthMm: number | null;
  widthMm: number | null;
  depthMm: number;
  girdle: GirdleThickness;
  weightCorrection: number;
  adjustmentFactor: number;
}): DiamondWeightResult {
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
    base = calculateRoundDiamondWeight(diameterMm, depthMm, weightCorrection);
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
  result: DiamondWeightResult,
  pageUrl: string
): string {
  const dims =
    result.shape === 'round'
      ? `Diameter: ${result.diameterMm?.toFixed(3)} mm · Depth: ${result.depthMm.toFixed(3)} mm`
      : `Length: ${result.lengthMm?.toFixed(3)} mm · Width: ${result.widthMm?.toFixed(3)} mm · Depth: ${result.depthMm.toFixed(3)} mm`;

  return [
    'Diamond Weight Calculator',
    `Shape: ${result.shapeLabel}`,
    dims,
    `Estimated weight: ${result.caratLabel}`,
    `GT: ${result.girdleFactor} · WC: ${result.weightCorrection} · AF: ${result.adjustmentFactor}`,
    pageUrl,
  ].join('\n');
}
