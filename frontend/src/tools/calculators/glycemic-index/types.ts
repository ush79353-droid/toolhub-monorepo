export type GiCategoryId =
  | 'sweetTreats'
  | 'dairy'
  | 'fruits'
  | 'cereal'
  | 'vegetables'
  | 'beverages';

export type GiBand = 'low' | 'medium' | 'high';

export interface GiFood {
  id: string;
  name: string;
  category: GiCategoryId;
  gi: number;
  note?: string;
}

export interface GlycemicIndexInput {
  /** Selected food id per category ('' = none). */
  selections: Record<GiCategoryId, string>;
  search: string;
}

export interface GlycemicIndexResult {
  food: GiFood;
  band: GiBand;
  bandLabel: string;
  disclaimer: string;
}

export type GlycemicIndexFieldErrors = { form?: string };

export function createDefaultInput(): GlycemicIndexInput {
  return {
    selections: {
      sweetTreats: '',
      dairy: '',
      fruits: '',
      cereal: '',
      vegetables: '',
      beverages: '',
    },
    search: '',
  };
}

export function createEmptyInput(): GlycemicIndexInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: GlycemicIndexInput,
  b: GlycemicIndexInput,
): boolean {
  return (
    a.search === b.search &&
    (Object.keys(a.selections) as GiCategoryId[]).every(
      (k) => a.selections[k] === b.selections[k],
    )
  );
}
