export interface VegetableCrop {
  id: string;
  name: string;
  /** Omni station spacing (inches). */
  seedDistanceIn: number;
  /** Omni yield rate (kg per foot of row). */
  yieldRateKgPerFt: number;
}

/** Omni Vegetable yield `$veggie` dataset (seed_distance inches, yield_rate kg/ft). */
export const VEGETABLE_CROPS: readonly VegetableCrop[] = [
  { id: 'artichoke', name: 'Artichoke', seedDistanceIn: 36, yieldRateKgPerFt: 0.5 },
  { id: 'beans', name: 'Beans', seedDistanceIn: 4, yieldRateKgPerFt: 1.5 },
  { id: 'beets', name: 'Beets', seedDistanceIn: 2, yieldRateKgPerFt: 1.4 },
  { id: 'broccoli', name: 'Broccoli', seedDistanceIn: 9, yieldRateKgPerFt: 0.75 },
  {
    id: 'brussel-sprouts',
    name: 'Brussel Sprouts',
    seedDistanceIn: 12,
    yieldRateKgPerFt: 0.6,
  },
  { id: 'cabbage', name: 'Cabbage', seedDistanceIn: 9, yieldRateKgPerFt: 1.5 },
  { id: 'carrots', name: 'Carrots', seedDistanceIn: 2, yieldRateKgPerFt: 1 },
  {
    id: 'cauliflower',
    name: 'Cauliflower',
    seedDistanceIn: 9,
    yieldRateKgPerFt: 0.9,
  },
  { id: 'celery', name: 'Celery', seedDistanceIn: 12, yieldRateKgPerFt: 1 },
  { id: 'chard', name: 'Chard', seedDistanceIn: 4, yieldRateKgPerFt: 0.85 },
  { id: 'collards', name: 'Collards', seedDistanceIn: 8, yieldRateKgPerFt: 0.75 },
  { id: 'corn', name: 'Corn', seedDistanceIn: 8, yieldRateKgPerFt: 0.75 },
  {
    id: 'cucumbers',
    name: 'Cucumbers',
    seedDistanceIn: 10,
    yieldRateKgPerFt: 1.2,
  },
  { id: 'eggplant', name: 'Eggplant', seedDistanceIn: 18, yieldRateKgPerFt: 0.75 },
  { id: 'garlic', name: 'Garlic', seedDistanceIn: 4, yieldRateKgPerFt: 0.35 },
  { id: 'kale', name: 'Kale', seedDistanceIn: 8, yieldRateKgPerFt: 0.75 },
  { id: 'kohlrabi', name: 'Kohlrabi', seedDistanceIn: 8, yieldRateKgPerFt: 0.5 },
  { id: 'leek', name: 'Leek', seedDistanceIn: 3, yieldRateKgPerFt: 0.45 },
  { id: 'lettuce', name: 'Lettuce', seedDistanceIn: 6, yieldRateKgPerFt: 0.5 },
  { id: 'melons', name: 'Melons', seedDistanceIn: 12, yieldRateKgPerFt: 1.1 },
  { id: 'okra', name: 'Okra', seedDistanceIn: 8, yieldRateKgPerFt: 0.6 },
  { id: 'onions', name: 'Onions', seedDistanceIn: 3, yieldRateKgPerFt: 1.15 },
  { id: 'peas', name: 'Peas', seedDistanceIn: 1, yieldRateKgPerFt: 0.4 },
  { id: 'peppers', name: 'Peppers', seedDistanceIn: 12, yieldRateKgPerFt: 0.5 },
  { id: 'potatoes', name: 'Potatoes', seedDistanceIn: 8, yieldRateKgPerFt: 1.2 },
  { id: 'pumpkins', name: 'Pumpkins', seedDistanceIn: 18, yieldRateKgPerFt: 3 },
  { id: 'radish', name: 'Radish', seedDistanceIn: 1, yieldRateKgPerFt: 1.1 },
  { id: 'spinach', name: 'Spinach', seedDistanceIn: 3, yieldRateKgPerFt: 0.5 },
  { id: 'squash', name: 'Squash', seedDistanceIn: 8, yieldRateKgPerFt: 2.25 },
  { id: 'tomatoes', name: 'Tomatoes', seedDistanceIn: 24, yieldRateKgPerFt: 1.65 },
  { id: 'turnips', name: 'Turnips', seedDistanceIn: 2, yieldRateKgPerFt: 1.5 },
  {
    id: 'watermelons',
    name: 'Watermelons',
    seedDistanceIn: 12,
    yieldRateKgPerFt: 1,
  },
] as const;

export function findCrop(id: string): VegetableCrop | undefined {
  return VEGETABLE_CROPS.find((c) => c.id === id);
}
