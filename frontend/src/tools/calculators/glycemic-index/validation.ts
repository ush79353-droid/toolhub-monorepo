import { resultForFoodId } from './calculation';
import type { GiCategoryId } from './types';
import type {
  GlycemicIndexFieldErrors,
  GlycemicIndexInput,
  GlycemicIndexResult,
} from './types';

export interface GlycemicIndexValidation {
  isValid: boolean;
  errors: GlycemicIndexFieldErrors;
  /** One result per selected category food (order: categories with selection). */
  results: GlycemicIndexResult[];
}

const CATEGORIES: GiCategoryId[] = [
  'sweetTreats',
  'dairy',
  'fruits',
  'cereal',
  'vegetables',
  'beverages',
];

export function validateGlycemicIndexInput(
  input: GlycemicIndexInput,
): GlycemicIndexValidation {
  const results: GlycemicIndexResult[] = [];
  for (const cat of CATEGORIES) {
    const id = input.selections[cat];
    if (!id) continue;
    const r = resultForFoodId(id);
    if (r) results.push(r);
  }

  if (results.length === 0) {
    return { isValid: false, errors: {}, results: [] };
  }

  return { isValid: true, errors: {}, results };
}
