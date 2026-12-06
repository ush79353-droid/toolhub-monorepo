import {
  calculateDogWalkingBenefits,
  durationMinutes,
  LB_TO_KG,
  weightToKg,
} from './calculation';
import type {
  DogWalkingBenefitsFieldErrors,
  DogWalkingBenefitsInput,
  DogWalkingBenefitsResult,
} from './types';

export interface DogWalkingBenefitsValidation {
  isValid: boolean;
  errors: DogWalkingBenefitsFieldErrors;
  result: DogWalkingBenefitsResult | null;
}

function parseNonNegativeInt(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim();
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (!/^\d+$/.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const value = Number(cleaned);
  if (!Number.isFinite(value) || value < 0) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function validateDogWalkingBenefitsInput(
  input: DogWalkingBenefitsInput,
): DogWalkingBenefitsValidation {
  const errors: DogWalkingBenefitsFieldErrors = {};

  const wh = parseNonNegativeInt(input.walkHours);
  const wm = parseNonNegativeInt(input.walkMinutes);
  const weight = parseNumber(input.weight);

  const allBlank =
    weight.blank &&
    wh.blank &&
    wm.blank &&
    input.playActivity === 'none' &&
    parseNonNegativeInt(input.playHours).blank &&
    parseNonNegativeInt(input.playMinutes).blank;

  if (allBlank) {
    return { isValid: false, errors: {}, result: null };
  }

  if (wh.invalid) {
    errors.walkHours = 'Enter whole hours (0 or more).';
  }
  if (wm.invalid) {
    errors.walkMinutes = 'Enter whole minutes (0–59).';
  }

  const hours = wh.blank ? 0 : wh.value ?? 0;
  const minutes = wm.blank ? 0 : wm.value ?? 0;
  if (minutes > 59) {
    errors.walkMinutes = 'Minutes must be 0–59.';
  }

  const walkTotal = durationMinutes(hours, minutes);
  if (!errors.walkHours && !errors.walkMinutes && walkTotal == null) {
    errors.walkMinutes = 'Enter a walk duration greater than zero.';
  }

  if (
    weight.blank ||
    weight.invalid ||
    weight.value === null ||
    !(weight.value > 0)
  ) {
    errors.weight = 'Enter a positive body weight.';
  }

  let playMinutesTotal = 0;
  if (input.playActivity !== 'none') {
    const ph = parseNonNegativeInt(input.playHours);
    const pm = parseNonNegativeInt(input.playMinutes);
    if (ph.invalid) {
      errors.playHours = 'Enter whole hours (0 or more).';
    }
    if (pm.invalid) {
      errors.playMinutes = 'Enter whole minutes (0–59).';
    }
    const pHours = ph.blank ? 0 : ph.value ?? 0;
    const pMins = pm.blank ? 0 : pm.value ?? 0;
    if (pMins > 59) {
      errors.playMinutes = 'Minutes must be 0–59.';
    }
    if (!errors.playHours && !errors.playMinutes) {
      const playDur = durationMinutes(pHours, pMins);
      if (playDur == null) {
        errors.playMinutes =
          'Enter play duration greater than zero when an activity is selected.';
      } else {
        playMinutesTotal = playDur;
      }
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const weightKg = weightToKg(weight.value!, input.weightUnit);
  if (weightKg == null) {
    return {
      isValid: false,
      errors: { weight: 'Enter a positive body weight.' },
      result: null,
    };
  }

  const result = calculateDogWalkingBenefits({
    pace: input.pace,
    weightKg,
    walkMinutes: walkTotal!,
    playActivity: input.playActivity,
    playMinutes: playMinutesTotal,
  });

  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not estimate calories burned.' },
      result: null,
    };
  }

  return { isValid: true, errors: {}, result };
}

export function convertWeightUnit(
  input: DogWalkingBenefitsInput,
  nextUnit: DogWalkingBenefitsInput['weightUnit'],
): DogWalkingBenefitsInput {
  if (input.weightUnit === nextUnit) return input;
  const parsed = parseNumber(input.weight);
  if (parsed.value === null || !(parsed.value > 0)) {
    return { ...input, weightUnit: nextUnit };
  }
  const kg =
    input.weightUnit === 'kg'
      ? parsed.value
      : parsed.value * LB_TO_KG;
  const converted =
    nextUnit === 'kg' ? kg : kg / LB_TO_KG;
  return {
    ...input,
    weightUnit: nextUnit,
    weight: String(Number(converted.toPrecision(8))),
  };
}