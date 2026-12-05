export type RecipeId = 'classic' | 'volume';

export type DryUnit = 'g' | 'kg' | 'cups';
export type LiquidUnit = 'ml' | 'l' | 'cups';

export interface RecipeConfig {
  id: RecipeId;
  label: string;
  blurb: string;
  /** weight = ratios in grams; volume = ratios in cups. Never mix. */
  system: 'weight' | 'volume';
  /** Base flour amount in the recipe’s native unit (g or cups). */
  flourBase: number;
  saltBase: number;
  waterBase: number;
  defaultFlourUnit: DryUnit;
  defaultSaltUnit: DryUnit;
  defaultWaterUnit: LiquidUnit;
}

/**
 * Ingredient-specific cup ↔ mass/volume factors (US cup = 236.588 mL).
 * Flour and salt are not interchangeable by volume.
 */
export const FLOUR_G_PER_CUP = 120;
export const SALT_G_PER_CUP = 273;
/** Water: 1 US cup ≈ 236.588 mL ≈ 236.588 g at ~1 g/mL. */
export const WATER_ML_PER_CUP = 236.588;

export const RECIPES: Record<RecipeId, RecipeConfig> = {
  classic: {
    id: 'classic',
    label: 'Classic dough',
    blurb:
      'Dough for simple models, without sophisticated detailed elements.',
    system: 'weight',
    flourBase: 200,
    saltBase: 200,
    waterBase: 125,
    defaultFlourUnit: 'g',
    defaultSaltUnit: 'g',
    defaultWaterUnit: 'ml',
  },
  volume: {
    id: 'volume',
    label: 'Volume dough (cups)',
    blurb:
      'Cup-based kitchen proportions (2 : 1 : ¾). Keep measurements in cups for this recipe.',
    system: 'volume',
    flourBase: 2,
    saltBase: 1,
    waterBase: 0.75,
    defaultFlourUnit: 'cups',
    defaultSaltUnit: 'cups',
    defaultWaterUnit: 'cups',
  },
};

export const RECIPE_OPTIONS = Object.values(RECIPES);

export function getRecipeConfiguration(id: RecipeId): RecipeConfig {
  const recipe = RECIPES[id];
  if (!recipe) throw new Error(`Unknown recipe: ${id}`);
  return recipe;
}
