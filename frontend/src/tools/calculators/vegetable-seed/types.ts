export interface VegetableSeedInput {
  seedTypeId: string;
  rowLengthCm: string;
  rowCount: string;
  seedDistanceCm: string;
  seedlingTypeId: string;
  seedlingRowLengthCm: string;
  seedlingRowCount: string;
  seedlingDistanceCm: string;
}

export interface VegetableSeedResult {
  seedCount: number;
  seedlingCount: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type VegetableSeedFieldErrors = Partial<
  Record<keyof VegetableSeedInput | 'form', string>
>;

export const IN_TO_CM = 2.54;

/** Omni seed dataset: spacing inches. */
export const SEED_TYPES = [
  { id: 'beans-chard-garlic', name: 'Beans/Chard/Garlic', inches: 4 },
  { id: 'beets-carrots', name: 'Beets/Carrots/Cauliflower/Turnips', inches: 2 },
  { id: 'broccoli-cabbage', name: 'Broccoli/Cabbage', inches: 9 },
  {
    id: 'brussels-melons',
    name: 'Brussel sprouts/Melons/Watermelons',
    inches: 12,
  },
  { id: 'collards-corn', name: 'Collards/Corn/Kale/Kohlrabi', inches: 8 },
  { id: 'okra-squash', name: 'Okra/Squash/Potatoes', inches: 8 },
  { id: 'cucumbers', name: 'Cucumbers', inches: 10 },
  { id: 'gourds-pumpkins', name: 'Gourds/Pumpkins', inches: 18 },
  { id: 'leek-onions', name: 'Leek/Onions/Spinach', inches: 3 },
  { id: 'lettuce', name: 'Lettuce', inches: 6 },
  { id: 'peas-radish', name: 'Peas/Radish', inches: 1 },
  { id: 'peppers-celery', name: 'Peppers/Celery/Eggplant', inches: 0 },
  { id: 'artichoke', name: 'Artichoke', inches: 0.25 },
  { id: 'tomatoes', name: 'Tomatoes', inches: 0.5 },
  { id: 'custom-seed', name: 'Enter custom seed distance', inches: null },
] as const;

export const SEEDLING_TYPES = [
  { id: 'artichoke-s', name: 'Artichoke', inches: 48 },
  { id: 'beans-carrots-s', name: 'Beans/Carrots', inches: 4 },
  { id: 'beets-s', name: 'Beets', inches: 3 },
  { id: 'peas-s', name: 'Peas', inches: 1 },
  { id: 'garlic-s', name: 'Garlic', inches: 6 },
  {
    id: 'cucumbers-corn-broccoli',
    name: 'Cucumbers/Corn/Broccoli/Cauliflower',
    inches: 12,
  },
  { id: 'kale-collards', name: 'Kale/Kohlrabi/Collards', inches: 12 },
  {
    id: 'brussels-eggplant',
    name: 'Brussel sprouts/Eggplant/Melons',
    inches: 18,
  },
  { id: 'cabbage-s', name: 'Cabbage', inches: 15 },
  { id: 'celery-lettuce', name: 'Celery/Lettuce', inches: 8 },
  { id: 'chard-s', name: 'Chard', inches: 6 },
  { id: 'gourds-tomatoes', name: 'Gourds/Pumpkins/Tomatoes', inches: 24 },
  { id: 'leek-s', name: 'Leek', inches: 4 },
  { id: 'okra-peppers', name: 'Okra/Peppers/Squash/Potatoes', inches: 12 },
  { id: 'onions-spinach', name: 'Onions/Spinach', inches: 6 },
  { id: 'turnips-s', name: 'Turnips', inches: 4 },
  { id: 'radish-s', name: 'Radish', inches: 2 },
  { id: 'watermelons-s', name: 'Watermelons', inches: 18 },
  { id: 'custom-seedling', name: 'Enter custom seedling distance', inches: null },
] as const;

export function createDefaultInput(): VegetableSeedInput {
  return {
    seedTypeId: 'cucumbers',
    rowLengthCm: '',
    rowCount: '1',
    seedDistanceCm: String(10 * IN_TO_CM),
    seedlingTypeId: 'cucumbers-corn-broccoli',
    seedlingRowLengthCm: '',
    seedlingRowCount: '1',
    seedlingDistanceCm: String(12 * IN_TO_CM),
  };
}

export function createEmptyInput(): VegetableSeedInput {
  return {
    ...createDefaultInput(),
    rowLengthCm: '',
    seedlingRowLengthCm: '',
    rowCount: '',
    seedlingRowCount: '',
  };
}
