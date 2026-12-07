import type { CatConditionId } from './types';

export interface CatConditionOption {
  id: CatConditionId;
  label: string;
  coefficient: number;
}

/** Omni Cat Calorie Calculator maintenance coefficients. */
export const CAT_CONDITIONS: readonly CatConditionOption[] = [
  { id: 'neutered_adult', label: 'Neutered adult', coefficient: 1.6 },
  { id: 'intact_adult', label: 'Non-neutered adult', coefficient: 1.8 },
  { id: 'weight_loss', label: 'Weight loss', coefficient: 1 },
  { id: 'weight_gain', label: 'Weight gain', coefficient: 1.7 },
  { id: 'kitten_0_4', label: '0–4 months old kitten', coefficient: 3 },
  {
    id: 'kitten_4_adult',
    label: '4 months to adult cat',
    coefficient: 2,
  },
] as const;

export function getCondition(
  id: CatConditionId,
): CatConditionOption {
  const found = CAT_CONDITIONS.find((c) => c.id === id);
  if (!found) throw new Error(`Unknown condition: ${id}`);
  return found;
}
