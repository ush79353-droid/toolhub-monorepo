import {
  ageToHours,
  calculateNewbornBili,
  umolToMgDl,
} from './calculation';
import type {
  NewbornBiliFieldErrors,
  NewbornBiliInput,
  NewbornBiliResult,
} from './types';

export interface NewbornBiliValidation {
  errors: NewbornBiliFieldErrors;
  result: NewbornBiliResult | null;
  unavailableReason: string | null;
}

export function validateNewbornBiliInput(
  input: NewbornBiliInput,
): NewbornBiliValidation {
  const errors: NewbornBiliFieldErrors = {};
  if (input.ageRaw.trim() === '') {
    return { errors: {}, result: null, unavailableReason: null };
  }

  const ageN = Number(input.ageRaw);
  if (!Number.isFinite(ageN) || ageN < 0) {
    errors.ageRaw = 'Enter a non-negative age.';
    return { errors, result: null, unavailableReason: null };
  }

  let tsbMgDl: number | null = null;
  if (input.tsbRaw.trim() !== '') {
    const tsbN = Number(input.tsbRaw);
    if (!Number.isFinite(tsbN) || tsbN < 0) {
      errors.tsbRaw = 'Enter a non-negative bilirubin.';
      return { errors, result: null, unavailableReason: null };
    }
    tsbMgDl = input.biliUnit === 'mg/dL' ? tsbN : umolToMgDl(tsbN);
  }

  const computed = calculateNewbornBili({
    ageHours: ageToHours(ageN, input.ageUnit),
    gestation: input.gestation,
    riskFactors: input.riskFactors,
    tsbMgDl,
  });

  if (!computed.ok) {
    return { errors: {}, result: null, unavailableReason: computed.reason };
  }

  return { errors: {}, result: computed.result, unavailableReason: null };
}
