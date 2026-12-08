import { calculatePlantPopulation } from './calculation';
import type {
  PlantPopulationFieldErrors,
  PlantPopulationInput,
  PlantPopulationResult,
} from './types';

export interface PlantPopulationValidation {
  isValid: boolean;
  errors: PlantPopulationFieldErrors;
  result: PlantPopulationResult | null;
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

export function validatePlantPopulationInput(
  input: PlantPopulationInput,
): PlantPopulationValidation {
  const len = parseNum(input.fieldLengthM);
  const wid = parseNum(input.fieldWidthM);
  const ps = parseNum(input.plantSpacingCm);
  const rs = parseNum(input.rowSpacingCm);
  const ww = parseNum(input.walkwayCm);
  const pps = parseNum(input.plantsPerStand);

  if (len.blank && wid.blank && ps.blank && rs.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: PlantPopulationFieldErrors = {};
  if (len.blank || len.invalid || len.value === null || !(len.value > 0)) {
    errors.fieldLengthM = 'Enter positive field length (m).';
  }
  if (wid.blank || wid.invalid || wid.value === null || !(wid.value > 0)) {
    errors.fieldWidthM = 'Enter positive field width (m).';
  }
  if (ps.blank || ps.invalid || ps.value === null || !(ps.value > 0)) {
    errors.plantSpacingCm = 'Enter positive plant spacing (cm).';
  }
  if (rs.blank || rs.invalid || rs.value === null || !(rs.value > 0)) {
    errors.rowSpacingCm = 'Enter positive row spacing (cm).';
  }
  if (ww.blank || ww.invalid || ww.value === null || ww.value < 0) {
    errors.walkwayCm = 'Enter a non-negative walkway width (cm).';
  }
  if (pps.blank || pps.invalid || pps.value === null || !(pps.value > 0)) {
    errors.plantsPerStand = 'Enter positive plants per stand.';
  }
  if (Object.keys(errors).length) return { isValid: false, errors, result: null };

  try {
    const result = calculatePlantPopulation({
      fieldLengthM: len.value!,
      fieldWidthM: wid.value!,
      plantSpacingCm: ps.value!,
      rowSpacingCm: rs.value!,
      walkwayCm: ww.value!,
      plantsPerStand: pps.value!,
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
