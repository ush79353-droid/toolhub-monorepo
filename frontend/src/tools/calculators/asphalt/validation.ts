import { calculateAsphalt } from './calculation';
import {
  DEFAULT_ASPHALT_DENSITY_KG_M3,
  type AsphaltFieldErrors,
  type AsphaltInput,
  type AsphaltResult,
} from './types';

export interface AsphaltValidation {
  isValid: boolean;
  errors: AsphaltFieldErrors;
  result: AsphaltResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

function parseOptionalPos(
  errors: AsphaltFieldErrors,
  key: keyof AsphaltInput,
  raw: string,
  label: string,
): number | undefined {
  const parsed = parseNum(raw);
  if (parsed.blank) return undefined;
  if (parsed.invalid || parsed.value === null || !(parsed.value > 0)) {
    errors[key] = `Enter a positive ${label}.`;
    return undefined;
  }
  return parsed.value;
}

export function validateAsphaltInput(input: AsphaltInput): AsphaltValidation {
  if (
    [input.lengthM, input.widthM, input.areaM2, input.thicknessCm].every(
      (f) => f.trim() === '',
    )
  ) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: AsphaltFieldErrors = {};
  const lengthM = parseOptionalPos(errors, 'lengthM', input.lengthM, 'length');
  const widthM = parseOptionalPos(errors, 'widthM', input.widthM, 'width');
  const areaM2 = parseOptionalPos(errors, 'areaM2', input.areaM2, 'area');
  const thicknessCm = parseOptionalPos(
    errors,
    'thicknessCm',
    input.thicknessCm,
    'thickness',
  );

  let densityKgM3: number | undefined;
  const densParsed = parseNum(input.densityKgM3);
  if (densParsed.blank) {
    densityKgM3 = DEFAULT_ASPHALT_DENSITY_KG_M3;
  } else if (
    densParsed.invalid ||
    densParsed.value === null ||
    !(densParsed.value > 0)
  ) {
    errors.densityKgM3 = 'Enter a positive density.';
  } else {
    densityKgM3 = densParsed.value;
  }

  let costPerTonnePkr: number | undefined;
  const costParsed = parseNum(input.costPerTonnePkr);
  if (!costParsed.blank) {
    if (
      costParsed.invalid ||
      costParsed.value === null ||
      costParsed.value < 0
    ) {
      errors.costPerTonnePkr = 'Enter a non-negative cost per tonne.';
    } else {
      costPerTonnePkr = costParsed.value;
    }
  }

  if (thicknessCm === undefined && !errors.thicknessCm) {
    errors.thicknessCm = 'Enter a positive thickness.';
  }

  if (Object.keys(errors).length > 0 || thicknessCm === undefined || densityKgM3 === undefined) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateAsphalt({
      lengthM,
      widthM,
      areaM2,
      thicknessCm,
      densityKgM3,
      costPerTonnePkr,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate asphalt.',
      },
      result: null,
    };
  }
}
