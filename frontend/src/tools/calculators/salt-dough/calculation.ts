import {
  FLOUR_G_PER_CUP,
  SALT_G_PER_CUP,
  WATER_ML_PER_CUP,
  getRecipeConfiguration,
  type DryUnit,
  type LiquidUnit,
  type RecipeId,
} from './recipes';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type EditedField,
  type SaltDoughResult,
} from './types';

/** Dry ingredient → grams. */
export function dryToGrams(
  amount: number,
  unit: DryUnit,
  kind: 'flour' | 'salt'
): number {
  const gPerCup = kind === 'flour' ? FLOUR_G_PER_CUP : SALT_G_PER_CUP;
  switch (unit) {
    case 'g':
      return amount;
    case 'kg':
      return amount * 1000;
    case 'cups':
      return amount * gPerCup;
    default: {
      const _e: never = unit;
      throw new Error(`Invalid dry unit: ${_e}`);
    }
  }
}

export function gramsToDry(
  grams: number,
  unit: DryUnit,
  kind: 'flour' | 'salt'
): number {
  const gPerCup = kind === 'flour' ? FLOUR_G_PER_CUP : SALT_G_PER_CUP;
  switch (unit) {
    case 'g':
      return grams;
    case 'kg':
      return grams / 1000;
    case 'cups':
      return grams / gPerCup;
    default: {
      const _e: never = unit;
      throw new Error(`Invalid dry unit: ${_e}`);
    }
  }
}

/** Water → milliliters (≈ grams at 1 g/mL). */
export function waterToMl(amount: number, unit: LiquidUnit): number {
  switch (unit) {
    case 'ml':
      return amount;
    case 'l':
      return amount * 1000;
    case 'cups':
      return amount * WATER_ML_PER_CUP;
    default: {
      const _e: never = unit;
      throw new Error(`Invalid liquid unit: ${_e}`);
    }
  }
}

export function mlToWater(ml: number, unit: LiquidUnit): number {
  switch (unit) {
    case 'ml':
      return ml;
    case 'l':
      return ml / 1000;
    case 'cups':
      return ml / WATER_ML_PER_CUP;
    default: {
      const _e: never = unit;
      throw new Error(`Invalid liquid unit: ${_e}`);
    }
  }
}

export function formatIngredientQuantity(n: number): string {
  if (!Number.isFinite(n)) return '—';
  const abs = Math.abs(n);
  let rounded: number;
  if (abs >= 100) rounded = Math.round(n * 100) / 100;
  else if (abs >= 10) rounded = Math.round(n * 1000) / 1000;
  else rounded = Math.round(n * 10000) / 10000;
  return String(rounded);
}

export function scaleRecipeFromFlour(
  flourCanonical: number,
  recipeId: RecipeId
): { flour: number; salt: number; water: number } {
  const r = getRecipeConfiguration(recipeId);
  const scale = flourCanonical / r.flourBase;
  return {
    flour: flourCanonical,
    salt: r.saltBase * scale,
    water: r.waterBase * scale,
  };
}

export function scaleRecipeFromField(
  amountCanonical: number,
  field: EditedField,
  recipeId: RecipeId
): { flour: number; salt: number; water: number } {
  const r = getRecipeConfiguration(recipeId);
  const base =
    field === 'flour'
      ? r.flourBase
      : field === 'salt'
        ? r.saltBase
        : r.waterBase;
  const scale = amountCanonical / base;
  return {
    flour: r.flourBase * scale,
    salt: r.saltBase * scale,
    water: r.waterBase * scale,
  };
}

/**
 * Convert a user amount in display units into the recipe’s canonical unit
 * (grams for weight recipes; cups for volume recipes).
 */
export function toCanonical(
  amount: number,
  field: EditedField,
  recipeId: RecipeId,
  flourUnit: DryUnit,
  saltUnit: DryUnit,
  waterUnit: LiquidUnit
): number {
  const r = getRecipeConfiguration(recipeId);
  if (r.system === 'volume') {
    // Volume recipe: canonical = cups
    if (field === 'water') {
      if (waterUnit === 'cups') return amount;
      return mlToWater(waterToMl(amount, waterUnit), 'cups');
    }
    const unit = field === 'flour' ? flourUnit : saltUnit;
    const kind = field === 'flour' ? 'flour' : 'salt';
    if (unit === 'cups') return amount;
    return gramsToDry(dryToGrams(amount, unit, kind), 'cups', kind);
  }
  // Weight recipe: flour/salt canonical = grams; water = grams ≈ mL
  if (field === 'water') return waterToMl(amount, waterUnit);
  const unit = field === 'flour' ? flourUnit : saltUnit;
  const kind = field === 'flour' ? 'flour' : 'salt';
  return dryToGrams(amount, unit, kind);
}

export function fromCanonical(
  canonical: number,
  field: EditedField,
  recipeId: RecipeId,
  flourUnit: DryUnit,
  saltUnit: DryUnit,
  waterUnit: LiquidUnit
): number {
  const r = getRecipeConfiguration(recipeId);
  if (r.system === 'volume') {
    if (field === 'water') {
      if (waterUnit === 'cups') return canonical;
      return mlToWater(
        waterToMl(canonical, 'cups'),
        waterUnit
      );
    }
    const unit = field === 'flour' ? flourUnit : saltUnit;
    const kind = field === 'flour' ? 'flour' : 'salt';
    if (unit === 'cups') return canonical;
    return gramsToDry(
      dryToGrams(canonical, 'cups', kind),
      unit,
      kind
    );
  }
  if (field === 'water') return mlToWater(canonical, waterUnit);
  const unit = field === 'flour' ? flourUnit : saltUnit;
  const kind = field === 'flour' ? 'flour' : 'salt';
  return gramsToDry(canonical, unit, kind);
}

export function generateSaltDoughResult(params: {
  recipeId: RecipeId;
  editedAmount: number;
  lastEdited: EditedField;
  flourUnit: DryUnit;
  saltUnit: DryUnit;
  waterUnit: LiquidUnit;
}): SaltDoughResult {
  const {
    recipeId,
    editedAmount,
    lastEdited,
    flourUnit,
    saltUnit,
    waterUnit,
  } = params;
  const recipe = getRecipeConfiguration(recipeId);
  const editedCanonical = toCanonical(
    editedAmount,
    lastEdited,
    recipeId,
    flourUnit,
    saltUnit,
    waterUnit
  );
  const scaled = scaleRecipeFromField(editedCanonical, lastEdited, recipeId);

  const flour = fromCanonical(
    scaled.flour,
    'flour',
    recipeId,
    flourUnit,
    saltUnit,
    waterUnit
  );
  const salt = fromCanonical(
    scaled.salt,
    'salt',
    recipeId,
    flourUnit,
    saltUnit,
    waterUnit
  );
  const water = fromCanonical(
    scaled.water,
    'water',
    recipeId,
    flourUnit,
    saltUnit,
    waterUnit
  );

  return {
    recipeId,
    recipeLabel: recipe.label,
    recipeBlurb: recipe.blurb,
    system: recipe.system,
    flour,
    salt,
    water,
    flourUnit,
    saltUnit,
    waterUnit,
    flourDisplay: formatIngredientQuantity(flour),
    saltDisplay: formatIngredientQuantity(salt),
    waterDisplay: formatIngredientQuantity(water),
    flourCanonical: scaled.flour,
    saltCanonical: scaled.salt,
    waterCanonical: scaled.water,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: SaltDoughResult,
  pageUrl: string
): string {
  return [
    'Salt Dough Calculator',
    `Recipe: ${result.recipeLabel}`,
    `Flour: ${result.flourDisplay} ${result.flourUnit}`,
    `Salt: ${result.saltDisplay} ${result.saltUnit}`,
    `Water: ${result.waterDisplay} ${result.waterUnit}`,
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ].join('\n');
}

/** When switching recipe, return default display strings for that recipe. */
export function defaultsForRecipe(recipeId: RecipeId): {
  flour: string;
  salt: string;
  water: string;
  flourUnit: DryUnit;
  saltUnit: DryUnit;
  waterUnit: LiquidUnit;
} {
  const r = getRecipeConfiguration(recipeId);
  return {
    flour: formatIngredientQuantity(r.flourBase),
    salt: formatIngredientQuantity(r.saltBase),
    water: formatIngredientQuantity(r.waterBase),
    flourUnit: r.defaultFlourUnit,
    saltUnit: r.defaultSaltUnit,
    waterUnit: r.defaultWaterUnit,
  };
}
