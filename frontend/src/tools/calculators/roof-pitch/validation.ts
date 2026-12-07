import { calculateRoofPitch } from './calculation';
import type {
  RoofPitchFieldErrors,
  RoofPitchInput,
  RoofPitchResult,
} from './types';

export interface RoofPitchValidation {
  isValid: boolean;
  errors: RoofPitchFieldErrors;
  result: RoofPitchResult | null;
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

export function validateRoofPitchInput(
  input: RoofPitchInput,
): RoofPitchValidation {
  const fields = {
    riseM: parseNum(input.riseM),
    runM: parseNum(input.runM),
    rafterM: parseNum(input.rafterM),
    pitchDeg: parseNum(input.pitchDeg),
    pitchPct: parseNum(input.pitchPct),
    pitchX12: parseNum(input.pitchX12),
  };

  const filled = Object.values(fields).filter((f) => !f.blank).length;
  if (filled < 2) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: RoofPitchFieldErrors = {};
  for (const [key, parsed] of Object.entries(fields) as Array<
    [keyof typeof fields, (typeof fields)[keyof typeof fields]]
  >) {
    if (parsed.blank) continue;
    if (parsed.invalid || parsed.value === null || !(parsed.value > 0)) {
      errors[key] = 'Enter a positive value.';
    }
  }
  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateRoofPitch({
      riseM: fields.riseM.value,
      runM: fields.runM.value,
      rafterM: fields.rafterM.value,
      pitchDeg: fields.pitchDeg.value,
      pitchPct: fields.pitchPct.value,
      pitchX12: fields.pitchX12.value,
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
