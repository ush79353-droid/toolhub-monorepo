import { ZONE_META, calculateTargetHeartRate } from './calculation';
import type {
  TargetHeartRateFieldErrors,
  TargetHeartRateInput,
  TargetHeartRateResult,
} from './types';

export interface TargetHeartRateValidation {
  isValid: boolean;
  errors: TargetHeartRateFieldErrors;
  result: TargetHeartRateResult | null;
}

const AGE_MIN = 10;
const AGE_MAX = 100;
const REST_MIN = 30;
const REST_MAX = 120;

export function validateTargetHeartRateInput(
  input: TargetHeartRateInput,
): TargetHeartRateValidation {
  const ageRaw = input.ageYears.trim();
  const restRaw = input.restingBpm.trim();
  const pctRaw = input.intensityPercent.trim();

  if (!ageRaw && !restRaw && !pctRaw) {
    return { isValid: false, errors: {}, result: null };
  }

  // Defaults leave resting+intensity filled; still need age for a result.
  if (!ageRaw && restRaw === '70' && pctRaw === '55') {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: TargetHeartRateFieldErrors = {};
  const age = Number(ageRaw);
  if (!ageRaw || !Number.isFinite(age)) {
    errors.ageYears = 'Enter age in years.';
  } else if (age < AGE_MIN || age > AGE_MAX) {
    errors.ageYears = `Age must be between ${AGE_MIN} and ${AGE_MAX}.`;
  }

  const resting = Number(restRaw);
  if (!restRaw || !Number.isFinite(resting)) {
    errors.restingBpm = 'Enter resting heart rate in bpm.';
  } else if (resting < REST_MIN || resting > REST_MAX) {
    errors.restingBpm = `Resting HR must be between ${REST_MIN} and ${REST_MAX} bpm.`;
  }

  const pct = Number(pctRaw);
  const zone = ZONE_META[input.zone];
  if (!pctRaw || !Number.isFinite(pct)) {
    errors.intensityPercent = 'Enter intensity as a percent.';
  } else if (pct < 0 || pct > 100) {
    errors.intensityPercent = 'Intensity must be between 0 and 100%.';
  } else if (pct < zone.minPct || pct > zone.maxPct) {
    errors.intensityPercent = `For ${zone.label}, use ${zone.minPct}–${zone.maxPct}%.`;
  }

  if (Object.keys(errors).length === 0 && Number.isFinite(age) && Number.isFinite(resting)) {
    const maxHr = 220 - age;
    if (resting >= maxHr) {
      errors.restingBpm =
        'Resting HR must be below estimated max HR (220 − age).';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateTargetHeartRate(input);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not calculate target heart rate.' },
      result: null,
    };
  }

  return { isValid: true, errors: {}, result };
}
