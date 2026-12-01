import { calculateStandardDrinks } from './calculation';
import type {
  StandardDrinkFieldErrors,
  StandardDrinkInput,
  StandardDrinkResult,
} from './types';

export type StandardDrinkValidation = {
  errors: StandardDrinkFieldErrors;
  result: StandardDrinkResult | null;
};

function nonNegIntOrZero(raw: string, label: string): string | undefined {
  if (raw.trim() === '') return undefined;
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 0) return `Enter a valid ${label} count.`;
  return undefined;
}

export function validateStandardDrinkInput(
  input: StandardDrinkInput,
): StandardDrinkValidation {
  const errors: StandardDrinkFieldErrors = {};

  const countFields: Array<[keyof StandardDrinkInput, string]> = [
    ['regularBeerCount', 'beer'],
    ['pintBeerCount', 'pint'],
    ['bomberBeerCount', 'bomber'],
    ['wineCount', 'wine'],
    ['maltLiquorCount', 'malt liquor'],
    ['spiritCount', 'spirit'],
    ['margaritaCount', 'margarita'],
    ['martiniCount', 'martini'],
    ['mojitoCount', 'mojito'],
    ['rumCokeCount', 'rum & coke'],
    ['vodkaTonicCount', 'vodka tonic'],
  ];
  for (const [key, label] of countFields) {
    const err = nonNegIntOrZero(String(input[key]), label);
    if (err) errors.form = err;
  }

  const hasCustomVol = input.customVolumeRaw.trim() !== '';
  const hasCustomAbv = input.customAbvRaw.trim() !== '';
  if (hasCustomVol || hasCustomAbv) {
    const vol = Number(input.customVolumeRaw);
    const abv = Number(input.customAbvRaw);
    if (!Number.isFinite(vol) || vol <= 0) {
      errors.customVolumeRaw = 'Enter a positive custom volume.';
    }
    if (!Number.isFinite(abv) || abv < 0 || abv > 100) {
      errors.customAbvRaw = 'Enter ABV between 0 and 100%.';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  return { errors, result: calculateStandardDrinks(input) };
}
