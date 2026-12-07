import { calculateDryMatter } from './calculation';
import type {
  AsFedNutrients,
  DryMatterFieldErrors,
  DryMatterInput,
  DryMatterResult,
} from './types';

export interface DryMatterValidation {
  isValid: boolean;
  errors: DryMatterFieldErrors;
  result: DryMatterResult | null;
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

function parseProduct(
  p: AsFedNutrients,
  suffix: '' | '2',
): {
  ok: boolean;
  blank: boolean;
  errors: DryMatterFieldErrors;
  values: {
    proteinPct: number;
    fatPct: number;
    fiberPct: number;
    moisturePct: number;
  } | null;
} {
  const protein = parseNum(p.proteinPct);
  const fat = parseNum(p.fatPct);
  const fiber = parseNum(p.fiberPct);
  const moisture = parseNum(p.moisturePct);
  if (protein.blank || fat.blank || fiber.blank || moisture.blank) {
    return { ok: false, blank: true, errors: {}, values: null };
  }
  const errors: DryMatterFieldErrors = {};
  const key = (base: string) =>
    (suffix ? `${base}${suffix}` : base) as keyof DryMatterFieldErrors;
  if (protein.invalid || protein.value === null || protein.value < 0) {
    errors[key('proteinPct')] = 'Enter a non-negative protein %.';
  }
  if (fat.invalid || fat.value === null || fat.value < 0) {
    errors[key('fatPct')] = 'Enter a non-negative fat %.';
  }
  if (fiber.invalid || fiber.value === null || fiber.value < 0) {
    errors[key('fiberPct')] = 'Enter a non-negative fiber %.';
  }
  if (moisture.invalid || moisture.value === null || moisture.value < 0) {
    errors[key('moisturePct')] = 'Enter a non-negative moisture %.';
  }
  if (Object.keys(errors).length > 0) {
    return { ok: false, blank: false, errors, values: null };
  }
  return {
    ok: true,
    blank: false,
    errors: {},
    values: {
      proteinPct: protein.value!,
      fatPct: fat.value!,
      fiberPct: fiber.value!,
      moisturePct: moisture.value!,
    },
  };
}

export function validateDryMatterInput(
  input: DryMatterInput,
): DryMatterValidation {
  const p1 = parseProduct(input.product1, '');
  if (p1.blank) return { isValid: false, errors: {}, result: null };
  if (!p1.ok || !p1.values) {
    return { isValid: false, errors: p1.errors, result: null };
  }

  let p2Values: typeof p1.values | null = null;
  if (input.mode === 'compare') {
    const p2 = parseProduct(input.product2, '2');
    if (p2.blank) return { isValid: false, errors: {}, result: null };
    if (!p2.ok || !p2.values) {
      return { isValid: false, errors: p2.errors, result: null };
    }
    p2Values = p2.values;
  }

  try {
    const result = calculateDryMatter({
      mode: input.mode,
      product1: p1.values,
      product2: p2Values,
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
