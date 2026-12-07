import type { DogActivityId } from './types';

export interface DogActivity {
  id: DogActivityId;
  label: string;
  /** Omni coefficient: kcal/day = factor × weight_kg^0.75 */
  factor: number;
}

/** Omni dog-calorie activity factors. */
export const DOG_ACTIVITIES: readonly DogActivity[] = [
  {
    id: 'low',
    label: 'Low (including senior): <1h/day',
    factor: 95,
  },
  {
    id: 'moderate_low',
    label: 'Moderate (low intensity): 1–3h/day',
    factor: 110,
  },
  {
    id: 'moderate_high',
    label: 'Moderate (high intensity): 3–6h/day',
    factor: 125,
  },
  {
    id: 'high',
    label: 'High (working dogs): 3–6h/day',
    factor: 175,
  },
] as const;

export function getDogActivity(id: DogActivityId): DogActivity {
  const found = DOG_ACTIVITIES.find((a) => a.id === id);
  if (!found) throw new Error('Unknown activity level.');
  return found;
}
