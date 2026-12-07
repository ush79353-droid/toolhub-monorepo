import { calculateCattlePerAcre } from './calculation';
import type {
  CattlePerAcreFieldErrors,
  CattlePerAcreInput,
  CattlePerAcreResult,
} from './types';

export interface CattlePerAcreValidation {
  isValid: boolean;
  errors: CattlePerAcreFieldErrors;
  result: CattlePerAcreResult | null;
}

function parsePositive(raw: string): number | 'empty' | 'invalid' {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return 'empty';
  const value = Number(cleaned);
  if (!Number.isFinite(value) || !(value > 0)) return 'invalid';
  return value;
}

export function validateCattlePerAcreInput(
  input: CattlePerAcreInput,
): CattlePerAcreValidation {
  const acres = parsePositive(input.pastureAcres);
  const util = parsePositive(input.utilizationPercent);
  const errors: CattlePerAcreFieldErrors = {};

  if (acres === 'empty' && input.pastureAcres.trim() === '') {
    // allow blank pasture → no result yet
  } else if (acres === 'empty' || acres === 'invalid') {
    errors.pastureAcres = 'Enter a positive pasture area in acres.';
  }

  if (util === 'empty' || util === 'invalid' || (typeof util === 'number' && util > 100)) {
    errors.utilizationPercent = 'Enter utilization 0–100%.';
  }

  let customAu: number | null = null;
  if (input.cattleTypeId === 'custom') {
    const cu = parsePositive(input.customAnimalUnits);
    if (cu === 'empty' || cu === 'invalid') {
      errors.customAnimalUnits = 'Enter custom animal units (>0).';
    } else customAu = cu;
  }

  let manualAum: number | null = null;
  if (input.forageMode === 'manual') {
    const m = parsePositive(input.manualAumPerAc);
    if (m === 'empty' || m === 'invalid') {
      errors.manualAumPerAc = 'Enter forage yield in AUM/ac.';
    } else manualAum = m;
  }

  if (acres === 'empty' || typeof acres !== 'number') {
    return { isValid: false, errors, result: null };
  }
  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateCattlePerAcre({
      cattleTypeId: input.cattleTypeId,
      customAnimalUnits: customAu,
      pastureAcres: acres,
      forageMode: input.forageMode,
      precipitationId: input.precipitationId,
      conditionId: input.conditionId,
      manualAumPerAc: manualAum,
      utilizationPercent: util as number,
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
