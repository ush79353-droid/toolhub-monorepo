import { calculateSquareYard } from './calculation';
import type {
  SquareYardFieldErrors,
  SquareYardInput,
  SquareYardResult,
} from './types';

export interface SquareYardValidation {
  isValid: boolean;
  errors: SquareYardFieldErrors;
  result: SquareYardResult | null;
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

function parsePrice(
  raw: string,
  key: keyof SquareYardInput,
  errors: SquareYardFieldErrors,
): number {
  const p = parseNum(raw);
  if (p.blank) return 0;
  if (p.invalid || p.value === null || p.value < 0) {
    errors[key] = 'Enter a non-negative price.';
    return 0;
  }
  return p.value;
}

export function validateSquareYardInput(
  input: SquareYardInput,
): SquareYardValidation {
  const a = parseNum(input.sideAFt);
  const b = parseNum(input.sideBFt);
  const r = parseNum(input.radiusFt);
  const base = parseNum(input.baseFt);
  const height = parseNum(input.heightFt);

  const anyDim =
    !a.blank || !b.blank || !r.blank || !base.blank || !height.blank;
  if (!anyDim) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: SquareYardFieldErrors = {};
  const areaMaterialPerYd2 = parsePrice(
    input.areaMaterialPerYd2,
    'areaMaterialPerYd2',
    errors,
  );
  const areaLaborPerYd2 = parsePrice(
    input.areaLaborPerYd2,
    'areaLaborPerYd2',
    errors,
  );
  const borderMaterialPerYd = parsePrice(
    input.borderMaterialPerYd,
    'borderMaterialPerYd',
    errors,
  );
  const borderLaborPerYd = parsePrice(
    input.borderLaborPerYd,
    'borderLaborPerYd',
    errors,
  );

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateSquareYard({
      shape: input.shape,
      sideAFt: a.blank ? null : a.value,
      sideBFt: b.blank ? null : b.value,
      radiusFt: r.blank ? null : r.value,
      baseFt: base.blank ? null : base.value,
      heightFt: height.blank ? null : height.value,
      areaMaterialPerYd2,
      areaLaborPerYd2,
      borderMaterialPerYd,
      borderLaborPerYd,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate.',
      },
      result: null,
    };
  }
}
