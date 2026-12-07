import type { DogFoodTypeId } from './types';

export interface DogFoodType {
  id: DogFoodTypeId;
  label: string;
  factor: number;
}

/** Omni dog-food MER factors (× RER). */
export const DOG_FOOD_TYPES: readonly DogFoodType[] = [
  { id: 'puppy_young', label: 'Puppy - 0 to 4 months', factor: 3 },
  { id: 'puppy_older', label: 'Puppy - 4 months to adult', factor: 2 },
  { id: 'inactive', label: 'Dog - inactive or obese prone', factor: 1.2 },
  {
    id: 'neutered',
    label: 'Dog (neutered/spayed) - average activity',
    factor: 1.6,
  },
  { id: 'intact', label: 'Dog (intact) - average activity', factor: 1.8 },
  { id: 'weight_loss', label: 'Dog - weight loss needed', factor: 1 },
  { id: 'weight_gain', label: 'Dog - weight gain needed', factor: 1.7 },
  { id: 'work_light', label: 'Working dog - light work', factor: 2 },
  { id: 'work_moderate', label: 'Working dog - moderate work', factor: 3 },
  { id: 'work_heavy', label: 'Working dog - heavy work', factor: 5 },
  { id: 'senior', label: 'Senior dog', factor: 1.1 },
] as const;

export function getDogFoodType(id: DogFoodTypeId): DogFoodType {
  const found = DOG_FOOD_TYPES.find((t) => t.id === id);
  if (!found) throw new Error('Unknown dog type.');
  return found;
}
