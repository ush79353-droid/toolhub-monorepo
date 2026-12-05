/**
 * Curated educational GI reference foods.
 *
 * Primary source: Atkinson FS et al. International tables of glycemic index
 * and glycemic load values 2021. Am J Clin Nutr. 2021;114(5):1625–1632.
 * https://diabetesjournals.org/care/article/44/7/1625/138526/International-Tables-of-Glycemic-Index-and
 *
 * Values are glucose=100 scale extracts for common reference items shown in
 * the task screenshot / prompt. Not an exhaustive database. Preparation and
 * brand vary — cite the tables for clinical use.
 */

import type { GiCategoryId, GiFood } from './types';

export const CATEGORY_LABELS: Record<GiCategoryId, string> = {
  sweetTreats: 'Sweet treats / snacks',
  dairy: 'Dairy / alternatives',
  fruits: 'Fruits / preserves',
  cereal: 'Cereal products',
  vegetables: 'Vegetables / preserves',
  beverages: 'Beverages',
};

export const GI_FOODS: readonly GiFood[] = [
  {
    id: 'banana-cake-sugar',
    name: 'Banana cake with sugar',
    category: 'sweetTreats',
    gi: 47,
    note: 'International tables (bakery / banana cake with sugar).',
  },
  {
    id: 'chocolate-cake',
    name: 'Chocolate cake',
    category: 'sweetTreats',
    gi: 41,
    note: 'International tables extract (chocolate cake).',
  },
  {
    id: 'chocolate-pudding',
    name: 'Chocolate pudding',
    category: 'dairy',
    gi: 47,
    note: 'Reference extract used in the task fixture set (dairy desserts vary).',
  },
  {
    id: 'yogurt-fruit',
    name: 'Fruit yogurt',
    category: 'dairy',
    gi: 41,
    note: 'Typical low-GI dairy dessert range from GI tables.',
  },
  {
    id: 'apple-raw',
    name: 'Apple, raw',
    category: 'fruits',
    gi: 40,
    note: 'Common raw-apple reference near International tables means.',
  },
  {
    id: 'banana-raw',
    name: 'Banana, raw',
    category: 'fruits',
    gi: 51,
    note: 'Ripe banana values commonly near low/mid boundary.',
  },
  {
    id: 'bagel-white',
    name: 'Bagel, white',
    category: 'cereal',
    gi: 69,
    note: 'International tables / common white bagel reference (medium).',
  },
  {
    id: 'white-bread',
    name: 'White wheat bread',
    category: 'cereal',
    gi: 75,
    note: 'Typical high-GI white bread reference.',
  },
  {
    id: 'baked-beans',
    name: 'Baked beans',
    category: 'vegetables',
    gi: 40,
    note: 'International tables canned baked beans (~40).',
  },
  {
    id: 'carrot-boiled',
    name: 'Carrots, boiled',
    category: 'vegetables',
    gi: 39,
    note: 'Boiled carrot reference commonly low GI.',
  },
  {
    id: 'apple-juice',
    name: 'Apple juice',
    category: 'beverages',
    gi: 41,
    note: 'Task fixture / common apple-juice GI near tables mean.',
  },
  {
    id: 'orange-juice',
    name: 'Orange juice',
    category: 'beverages',
    gi: 50,
    note: 'Common orange-juice GI reference (low).',
  },
] as const;

export function foodsInCategory(category: GiCategoryId): GiFood[] {
  return GI_FOODS.filter((f) => f.category === category);
}

export function findFoodById(id: string): GiFood | undefined {
  return GI_FOODS.find((f) => f.id === id);
}

export function searchFoods(query: string): GiFood[] {
  const q = query.trim().toLowerCase();
  if (!q) return [...GI_FOODS];
  return GI_FOODS.filter(
    (f) =>
      f.name.toLowerCase().includes(q) ||
      CATEGORY_LABELS[f.category].toLowerCase().includes(q),
  );
}
