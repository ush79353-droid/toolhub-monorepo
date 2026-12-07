/**
 * GD&T true position (Omni construction/true-position).
 * PV = 2√((TB−MB)²+(TC−MC)²)
 * Bonus MMC = |actual − MMC|; Bonus LMC = |actual − LMC|; RFS bonus = 0
 * Bore MMC = min size; Bore LMC = max size; Shaft MMC = max; Shaft LMC = min
 * Source: https://www.omnicalculator.com/construction/true-position
 */

import type {
  FeatureType,
  MaterialCondition,
  TruePositionResult,
} from './types';

export const SOURCE_NOTE =
  'Omni GD&T: PV=2√((TB−MB)²+(TC−MC)²); TT=tol+bonus; excess=PV−TT.';

export const DISCLAIMER =
  'Educational GD&T check. Confirm with ASME Y14.5 / drawing notes for production.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function featureSizeLimits(
  featureType: FeatureType,
  nominal: number,
  tolPlus: number,
  tolMinus: number,
): { mmc: number; lmc: number } {
  if (!(nominal > 0)) throw new Error('Feature size must be positive.');
  if (tolPlus < 0 || tolMinus < 0) {
    throw new Error('Size tolerances must be non-negative.');
  }
  const max = nominal + tolPlus;
  const min = nominal - tolMinus;
  if (featureType === 'bore') {
    return { mmc: min, lmc: max };
  }
  return { mmc: max, lmc: min };
}

export function calculateBonus(
  materialCondition: MaterialCondition,
  featureType: FeatureType,
  nominal: number,
  tolPlus: number,
  tolMinus: number,
  actualSize: number | null,
): { bonus: number; mmc: number | null; lmc: number | null } {
  if (materialCondition === 'RFS') {
    return { bonus: 0, mmc: null, lmc: null };
  }
  if (actualSize === null || !(actualSize > 0)) {
    throw new Error('Measured feature size is required for MMC/LMC.');
  }
  const { mmc, lmc } = featureSizeLimits(
    featureType,
    nominal,
    tolPlus,
    tolMinus,
  );
  const bonus =
    materialCondition === 'MMC'
      ? Math.abs(actualSize - mmc)
      : Math.abs(actualSize - lmc);
  return { bonus, mmc, lmc };
}

export function calculateTruePosition(input: {
  positionToleranceMm: number;
  materialCondition: MaterialCondition;
  featureType: FeatureType;
  featureDiameterMm: number | null;
  tolPlusMm: number;
  tolMinusMm: number;
  trueBMm: number;
  trueCMm: number;
  measuredBMm: number;
  measuredCMm: number;
  measuredFeatureMm: number | null;
}): TruePositionResult {
  const {
    positionToleranceMm,
    materialCondition,
    featureType,
    trueBMm,
    trueCMm,
    measuredBMm,
    measuredCMm,
  } = input;
  if (!(positionToleranceMm >= 0)) {
    throw new Error('Position tolerance must be non-negative.');
  }

  const offsetBMm = measuredBMm - trueBMm;
  const offsetCMm = measuredCMm - trueCMm;
  const positionVariationMm =
    2 * Math.sqrt(offsetBMm * offsetBMm + offsetCMm * offsetCMm);

  let bonusToleranceMm = 0;
  let mmcSizeMm: number | null = null;
  let lmcSizeMm: number | null = null;

  if (materialCondition !== 'RFS') {
    if (
      input.featureDiameterMm === null ||
      !(input.featureDiameterMm > 0)
    ) {
      throw new Error('Feature size is required for MMC/LMC.');
    }
    const b = calculateBonus(
      materialCondition,
      featureType,
      input.featureDiameterMm,
      input.tolPlusMm,
      input.tolMinusMm,
      input.measuredFeatureMm,
    );
    bonusToleranceMm = b.bonus;
    mmcSizeMm = b.mmc;
    lmcSizeMm = b.lmc;
  }

  const totalToleranceMm = positionToleranceMm + bonusToleranceMm;
  const toleranceExcessMm = positionVariationMm - totalToleranceMm;
  const passes = positionVariationMm <= totalToleranceMm + 1e-12;

  return {
    offsetBMm: round(offsetBMm, 6),
    offsetCMm: round(offsetCMm, 6),
    positionVariationMm: round(positionVariationMm, 6),
    drawingToleranceMm: round(positionToleranceMm, 6),
    mmcSizeMm: mmcSizeMm === null ? null : round(mmcSizeMm, 6),
    lmcSizeMm: lmcSizeMm === null ? null : round(lmcSizeMm, 6),
    bonusToleranceMm: round(bonusToleranceMm, 6),
    totalToleranceMm: round(totalToleranceMm, 6),
    toleranceExcessMm: round(toleranceExcessMm, 6),
    passes,
    interpretation: passes
      ? `PV ${round(positionVariationMm, 4)} mm ≤ TT ${round(totalToleranceMm, 4)} mm — within tolerance.`
      : `PV ${round(positionVariationMm, 4)} mm exceeds TT by ${round(toleranceExcessMm, 4)} mm.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
