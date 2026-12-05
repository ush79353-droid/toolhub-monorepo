import {
  getRecipeConfiguration,
  type DryUnit,
  type LiquidUnit,
  type RecipeId,
} from './recipes';

export type { DryUnit, LiquidUnit, RecipeId };
export type EditedField = 'flour' | 'salt' | 'water';

export const MODEL_NOTE =
  'Classic dough scales 200 g flour : 200 g salt : 125 g water. Volume dough uses 2 : 1 : ¾ cups. Cup↔mass uses ingredient-specific factors (flour ≠ salt). Craft recipe aid—not food nutrition advice.';

export const DISCLAIMER =
  'Salt dough is for crafts and modeling. Do not eat unfinished dough. Drying or baking times depend on thickness and your oven—verify for your project.';

export const GUIDANCE_NOTE =
  'Pick a recipe, enter one ingredient amount, and the others scale to keep the recipe ratio. Change units without breaking the proportions.';

export interface SaltDoughInput {
  recipeId: RecipeId;
  flour: string;
  salt: string;
  water: string;
  flourUnit: DryUnit;
  saltUnit: DryUnit;
  waterUnit: LiquidUnit;
  lastEdited: EditedField;
}

export interface SaltDoughResult {
  recipeId: RecipeId;
  recipeLabel: string;
  recipeBlurb: string;
  system: 'weight' | 'volume';
  flour: number;
  salt: number;
  water: number;
  flourUnit: DryUnit;
  saltUnit: DryUnit;
  waterUnit: LiquidUnit;
  flourDisplay: string;
  saltDisplay: string;
  waterDisplay: string;
  /** Canonical scale base (flour grams for weight; flour cups for volume). */
  flourCanonical: number;
  saltCanonical: number;
  waterCanonical: number;
  modelNote: string;
  disclaimer: string;
}

export type SaltDoughFieldErrors = {
  form?: string;
  flour?: string;
  salt?: string;
  water?: string;
  flourUnit?: string;
  saltUnit?: string;
  waterUnit?: string;
};

export function createEmptyInput(): SaltDoughInput {
  const recipe = getRecipeConfiguration('classic');
  return {
    recipeId: 'classic',
    flour: String(recipe.flourBase),
    salt: String(recipe.saltBase),
    water: String(recipe.waterBase),
    flourUnit: recipe.defaultFlourUnit,
    saltUnit: recipe.defaultSaltUnit,
    waterUnit: recipe.defaultWaterUnit,
    lastEdited: 'flour',
  };
}

export function createBlankInput(): SaltDoughInput {
  return createEmptyInput();
}

export const DRY_UNIT_OPTIONS: ReadonlyArray<{ value: DryUnit; label: string }> =
  [
    { value: 'g', label: 'g' },
    { value: 'kg', label: 'kg' },
    { value: 'cups', label: 'cups' },
  ];

export const LIQUID_UNIT_OPTIONS: ReadonlyArray<{
  value: LiquidUnit;
  label: string;
}> = [
  { value: 'ml', label: 'mL' },
  { value: 'l', label: 'L' },
  { value: 'cups', label: 'cups' },
];
