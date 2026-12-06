import { calculateBoltTorque } from './calculation';
import {
  BOLT_K,
  LUBE_PCT,
  type BoltTorqueFieldErrors,
  type BoltTorqueInput,
  type BoltTorqueResult,
} from './types';

export interface BoltTorqueValidation {
  isValid: boolean;
  errors: BoltTorqueFieldErrors;
  result: BoltTorqueResult | null;
}

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

export function validateBoltTorqueInput(
  input: BoltTorqueInput,
): BoltTorqueValidation {
  const kParsed = parseNumber(input.kValue);
  const d = parseNumber(input.diameterMm);
  const lParsed = parseNumber(input.lubePercent);
  const f = parseNumber(input.forceN);
  const t = parseNumber(input.torqueNm);

  if (d.blank && f.blank && t.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: BoltTorqueFieldErrors = {};
  const k =
    input.boltPreset === 'custom-k'
      ? kParsed.value
      : BOLT_K[input.boltPreset];
  if (k === null || kParsed.invalid || !(k! > 0)) {
    errors.kValue = 'Enter a positive K constant.';
  }
  if (d.blank || d.invalid || d.value === null || d.value <= 0) {
    errors.diameterMm = 'Enter a positive bolt diameter (mm).';
  }
  const l =
    input.lubePreset === 'custom-l'
      ? lParsed.value
      : LUBE_PCT[input.lubePreset];
  if (
    l === null ||
    lParsed.invalid ||
    l! < 0 ||
    l! >= 100
  ) {
    errors.lubePercent = 'Lubrication factor must be ≥ 0 and < 100%.';
  }

  if (input.solveMode === 'torque-from-force') {
    if (f.blank || f.invalid || f.value === null || f.value <= 0) {
      errors.forceN = 'Enter a positive clamping force (N).';
    }
  } else if (t.blank || t.invalid || t.value === null || t.value <= 0) {
    errors.torqueNm = 'Enter a positive torque (N·m).';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateBoltTorque({
      k: k!,
      diameterM: d.value! / 1000,
      lubePercent: l!,
      forceN:
        input.solveMode === 'torque-from-force' ? f.value! : null,
      torqueNm:
        input.solveMode === 'force-from-torque' ? t.value! : null,
      prefer: input.solveMode === 'torque-from-force' ? 'torque' : 'force',
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate bolt torque.',
      },
      result: null,
    };
  }
}
