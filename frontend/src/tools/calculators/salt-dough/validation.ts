import {
  dryToGrams,
  formatIngredientQuantity,
  generateSaltDoughResult,
  gramsToDry,
  mlToWater,
  waterToMl,
} from './calculation';
import { getRecipeConfiguration, type RecipeId } from './recipes';
import type {
  DryUnit,
  EditedField,
  LiquidUnit,
  SaltDoughFieldErrors,
  SaltDoughInput,
  SaltDoughResult,
} from './types';
import { DRY_UNIT_OPTIONS, LIQUID_UNIT_OPTIONS } from './types';

const MAX_AMOUNT = 1e9;

function isRecipeId(v: string): v is RecipeId {
  try {
    getRecipeConfiguration(v as RecipeId);
    return true;
  } catch {
    return false;
  }
}

function isDryUnit(v: string): v is DryUnit {
  return DRY_UNIT_OPTIONS.some((o) => o.value === v);
}

function isLiquidUnit(v: string): v is LiquidUnit {
  return LIQUID_UNIT_OPTIONS.some((o) => o.value === v);
}

function parsePositive(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (/infinity|nan/i.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const n = Number(cleaned);
  if (!Number.isFinite(n)) return { value: null, blank: false, invalid: true };
  return { value: n, blank: false, invalid: false };
}

export function evaluateSaltDough(input: SaltDoughInput): {
  errors: SaltDoughFieldErrors;
  result: SaltDoughResult | null;
  synced?: Pick<SaltDoughInput, 'flour' | 'salt' | 'water'>;
} {
  const errors: SaltDoughFieldErrors = {};

  if (!isRecipeId(input.recipeId)) {
    errors.form = 'Please select a valid recipe.';
  }
  if (!isDryUnit(input.flourUnit)) {
    errors.flourUnit = 'Please select a valid measurement unit.';
  }
  if (!isDryUnit(input.saltUnit)) {
    errors.saltUnit = 'Please select a valid measurement unit.';
  }
  if (!isLiquidUnit(input.waterUnit)) {
    errors.waterUnit = 'Please select a valid measurement unit.';
  }

  const field: EditedField = input.lastEdited;
  const raw =
    field === 'flour'
      ? input.flour
      : field === 'salt'
        ? input.salt
        : input.water;
  const parsed = parsePositive(raw);

  if (parsed.blank) {
    errors[field] =
      field === 'flour'
        ? 'Please enter the flour quantity.'
        : field === 'salt'
          ? 'Please enter a valid salt quantity.'
          : 'Please enter a valid water quantity.';
  } else if (parsed.invalid || parsed.value == null) {
    errors[field] = `Please enter a valid ${field} quantity.`;
  } else if (!(parsed.value > 0)) {
    errors[field] =
      field === 'flour'
        ? 'Flour quantity must be greater than zero.'
        : `${field[0]!.toUpperCase()}${field.slice(1)} quantity must be greater than zero.`;
  } else if (parsed.value > MAX_AMOUNT) {
    errors[field] = 'Quantity is too large.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    const result = generateSaltDoughResult({
      recipeId: input.recipeId,
      editedAmount: parsed.value!,
      lastEdited: field,
      flourUnit: input.flourUnit,
      saltUnit: input.saltUnit,
      waterUnit: input.waterUnit,
    });
    return {
      errors,
      result,
      synced: {
        flour: result.flourDisplay,
        salt: result.saltDisplay,
        water: result.waterDisplay,
      },
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate salt dough quantities.' },
      result: null,
    };
  }
}

/** Preserve physical quantity when a dry unit dropdown changes. */
export function convertDryDisplay(
  amountStr: string,
  from: DryUnit,
  to: DryUnit,
  kind: 'flour' | 'salt'
): string {
  const parsed = parsePositive(amountStr);
  if (parsed.blank || parsed.invalid || parsed.value == null) return amountStr;
  if (from === to) return amountStr;
  const grams = dryToGrams(parsed.value, from, kind);
  return formatIngredientQuantity(gramsToDry(grams, to, kind));
}

export function convertLiquidDisplay(
  amountStr: string,
  from: LiquidUnit,
  to: LiquidUnit
): string {
  const parsed = parsePositive(amountStr);
  if (parsed.blank || parsed.invalid || parsed.value == null) return amountStr;
  if (from === to) return amountStr;
  const ml = waterToMl(parsed.value, from);
  return formatIngredientQuantity(mlToWater(ml, to));
}
