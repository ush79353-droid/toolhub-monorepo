import { calculateExclusivePumping, toFlOz, weightToKg } from './calculation';
import type {
  ExclusivePumpingFieldErrors,
  ExclusivePumpingInput,
  ExclusivePumpingResult,
} from './types';

export interface ExclusivePumpingValidation {
  errors: ExclusivePumpingFieldErrors;
  result: ExclusivePumpingResult | null;
}

function parseNonNeg(
  raw: string,
  label: string,
): { value: number | null; error?: string; blank: boolean } {
  if (raw.trim() === '') return { value: null, blank: true };
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 0) {
    return { value: null, blank: false, error: `Enter a non-negative ${label}.` };
  }
  return { value: n, blank: false };
}

export function validateExclusivePumpingInput(
  input: ExclusivePumpingInput,
): ExclusivePumpingValidation {
  const errors: ExclusivePumpingFieldErrors = {};

  const weight = parseNonNeg(input.weightRaw, 'weight');
  if (weight.error) errors.weightRaw = weight.error;
  else if (!weight.blank && weight.value === 0) {
    errors.weightRaw = 'Enter a positive weight.';
  }

  const feedings = parseNonNeg(input.feedingsRaw, 'feed count');
  if (feedings.error) errors.feedingsRaw = feedings.error;
  else if (!feedings.blank && (feedings.value === 0 || !Number.isInteger(feedings.value))) {
    errors.feedingsRaw = 'Enter a whole number of feedings (≥ 1), or leave blank.';
  }

  const pumped = parseNonNeg(input.pumpedRaw, 'pumped volume');
  if (pumped.error) errors.pumpedRaw = pumped.error;

  const consumed = parseNonNeg(input.consumedRaw, 'consumed volume');
  if (consumed.error) errors.consumedRaw = consumed.error;

  const ageNow = parseNonNeg(input.ageNowMosRaw, 'current age');
  if (ageNow.error) errors.ageNowMosRaw = ageNow.error;

  const ageTarget = parseNonNeg(input.ageTargetMosRaw, 'target age');
  if (ageTarget.error) errors.ageTargetMosRaw = ageTarget.error;
  else if (
    !ageTarget.blank &&
    !ageNow.blank &&
    ageTarget.value != null &&
    ageNow.value != null &&
    ageTarget.value < ageNow.value
  ) {
    errors.ageTargetMosRaw = 'Target age must be ≥ current age.';
  }

  const stash = parseNonNeg(input.stashRaw, 'stash volume');
  if (stash.error) errors.stashRaw = stash.error;

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const weightKg =
    weight.value != null && weight.value > 0
      ? weightToKg(weight.value, input.weightUnit)
      : null;

  const pumpedFlOz =
    pumped.value != null
      ? toFlOz(pumped.value, input.knownVolumeUnit)
      : null;
  const consumedFlOz =
    consumed.value != null
      ? toFlOz(consumed.value, input.knownVolumeUnit)
      : null;
  const stashFlOz =
    stash.value != null ? toFlOz(stash.value, input.stashUnit) : 0;

  return {
    errors: {},
    result: calculateExclusivePumping(input, {
      weightKg,
      feedings: feedings.value,
      pumpedFlOz,
      consumedFlOz,
      ageNowMos: ageNow.value,
      ageTargetMos: ageTarget.value,
      stashFlOz,
    }),
  };
}
