import { calculateTruePosition } from './calculation';
import type {
  TruePositionFieldErrors,
  TruePositionInput,
  TruePositionResult,
} from './types';

export interface TruePositionValidation {
  isValid: boolean;
  errors: TruePositionFieldErrors;
  result: TruePositionResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

export function validateTruePositionInput(
  input: TruePositionInput,
): TruePositionValidation {
  const tol = parseNum(input.positionToleranceMm);
  const feat = parseNum(input.featureDiameterMm);
  const tp = parseNum(input.tolPlusMm);
  const tm = parseNum(input.tolMinusMm);
  const tB = parseNum(input.trueBMm);
  const tC = parseNum(input.trueCMm);
  const mB = parseNum(input.measuredBMm);
  const mC = parseNum(input.measuredCMm);
  const mF = parseNum(input.measuredFeatureMm);

  const needsSize = input.materialCondition !== 'RFS';
  const coreReady =
    !tol.blank && !tB.blank && !tC.blank && !mB.blank && !mC.blank;
  const sizeReady =
    !needsSize ||
    (!feat.blank && !tp.blank && !tm.blank && !mF.blank);

  if (!coreReady || !sizeReady) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: TruePositionFieldErrors = {};
  if (tol.invalid || tol.value === null || tol.value < 0) {
    errors.positionToleranceMm = 'Enter a non-negative position tolerance.';
  }
  if (tB.invalid || tB.value === null) errors.trueBMm = 'Enter datum B basic.';
  if (tC.invalid || tC.value === null) errors.trueCMm = 'Enter datum C basic.';
  if (mB.invalid || mB.value === null) errors.measuredBMm = 'Enter measured B.';
  if (mC.invalid || mC.value === null) errors.measuredCMm = 'Enter measured C.';

  let featureDiameterMm: number | null = null;
  let tolPlusMm = 0;
  let tolMinusMm = 0;
  let measuredFeatureMm: number | null = null;

  if (needsSize) {
    if (feat.invalid || feat.value === null || !(feat.value > 0)) {
      errors.featureDiameterMm = 'Enter a positive feature size.';
    } else featureDiameterMm = feat.value;
    if (tp.invalid || tp.value === null || tp.value < 0) {
      errors.tolPlusMm = 'Enter a non-negative + tolerance.';
    } else tolPlusMm = tp.value;
    if (tm.invalid || tm.value === null || tm.value < 0) {
      errors.tolMinusMm = 'Enter a non-negative − tolerance.';
    } else tolMinusMm = tm.value;
    if (mF.invalid || mF.value === null || !(mF.value > 0)) {
      errors.measuredFeatureMm = 'Enter measured feature size.';
    } else measuredFeatureMm = mF.value;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateTruePosition({
      positionToleranceMm: tol.value!,
      materialCondition: input.materialCondition,
      featureType: input.featureType,
      featureDiameterMm,
      tolPlusMm,
      tolMinusMm,
      trueBMm: tB.value!,
      trueCMm: tC.value!,
      measuredBMm: mB.value!,
      measuredCMm: mC.value!,
      measuredFeatureMm,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form: err instanceof Error ? err.message : 'Could not calculate.',
      },
      result: null,
    };
  }
}
