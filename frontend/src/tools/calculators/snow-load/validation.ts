import { calculateSnowLoad } from './calculation';
import { SNOW_PROVINCES } from './locations';
import type {
  SnowLoadFieldErrors,
  SnowLoadInput,
  SnowLoadResult,
} from './types';

export interface SnowLoadValidation {
  isValid: boolean;
  errors: SnowLoadFieldErrors;
  result: SnowLoadResult | null;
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

function findLoads(province: string, location: string) {
  const prov = SNOW_PROVINCES.find((p) => p.name === province);
  const loc = prov?.locations.find((l) => l.name === location);
  return loc ?? null;
}

export function validateSnowLoadInput(
  input: SnowLoadInput,
): SnowLoadValidation {
  const L = parseNum(input.lengthM);
  const W = parseNum(input.widthM);
  const pitch = parseNum(input.pitchX12);
  const cover = parseNum(input.coverCm);
  const cw = parseNum(input.exposureCw);
  const cs = parseNum(input.slipperinessCs);
  const is = parseNum(input.importanceIs);

  if (L.blank || W.blank || cover.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: SnowLoadFieldErrors = {};
  if (L.invalid || L.value === null || !(L.value > 0)) {
    errors.lengthM = 'Enter a positive roof length.';
  }
  if (W.invalid || W.value === null || !(W.value > 0)) {
    errors.widthM = 'Enter a positive roof width.';
  }
  let pitchX12 = 0;
  if (!pitch.blank) {
    if (pitch.invalid || pitch.value === null || pitch.value < 0) {
      errors.pitchX12 = 'Enter a non-negative pitch.';
    } else pitchX12 = pitch.value;
  }
  if (cover.invalid || cover.value === null || cover.value < 0) {
    errors.coverCm = 'Enter a non-negative snow cover.';
  }

  const loc = findLoads(input.province, input.location);
  if (!loc) {
    errors.location = 'Select a listed location.';
  }

  let cwVal = 1;
  let csVal = 1;
  let isVal = 1;
  if (input.showAdvanced) {
    if (!cw.blank) {
      if (cw.invalid || cw.value === null || !(cw.value > 0)) {
        errors.exposureCw = 'Enter a positive Cw.';
      } else cwVal = cw.value;
    }
    if (!cs.blank) {
      if (cs.invalid || cs.value === null || !(cs.value > 0)) {
        errors.slipperinessCs = 'Enter a positive Cs.';
      } else csVal = cs.value;
    }
    if (!is.blank) {
      if (is.invalid || is.value === null || !(is.value > 0)) {
        errors.importanceIs = 'Enter a positive Is.';
      } else isVal = is.value;
    }
  }

  if (Object.keys(errors).length > 0 || !loc) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateSnowLoad({
      lengthM: L.value!,
      widthM: W.value!,
      pitchX12,
      coverCm: cover.value!,
      snowType: input.snowType,
      ssKpa: loc.ssKpa,
      srKpa: loc.srKpa,
      cw: cwVal,
      cs: csVal,
      importanceIs: isVal,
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
