export interface TreeValueInput {
  speciesId: string;
  circumferenceCm: string;
  heightM: string;
}

export interface TreeValueResult {
  speciesName: string;
  basicValue: number;
  circumferenceIn: number;
  heightFt: number;
  treeValueUsd: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type TreeValueFieldErrors = Partial<
  Record<keyof TreeValueInput | 'form', string>
>;

/** Omni treeTypeDS basic values (biology/tree-value). */
export const TREE_VALUE_SPECIES = [
  { id: 'beech', name: 'Beech', basicValue: 1.06 },
  { id: 'black-cherry', name: 'Black Cherry', basicValue: 2.3 },
  { id: 'black-ebony', name: 'Black Ebony', basicValue: 55.75 },
  { id: 'black-locust', name: 'Black Locust', basicValue: 1.75 },
  { id: 'black-walnut', name: 'Black Walnut', basicValue: 3.85 },
  { id: 'chestnut', name: 'Chestnut', basicValue: 3.08 },
  { id: 'douglas-fir', name: 'Douglas Fir', basicValue: 1.05 },
  { id: 'elm', name: 'Elm', basicValue: 1.35 },
  { id: 'eucalyptus', name: 'Eucalyptus', basicValue: 2.1 },
  { id: 'fruit-wood', name: 'Fruit Wood', basicValue: 18.12 },
  { id: 'poplar', name: 'Poplar', basicValue: 0.35 },
  { id: 'loblolly-pine', name: 'Loblolly Pine', basicValue: 0.55 },
  { id: 'mahogany', name: 'Mahogany', basicValue: 15.16 },
  { id: 'paper-birch', name: 'Paper Birch', basicValue: 0.65 },
  { id: 'paulownia', name: 'Paulownia', basicValue: 1.85 },
  { id: 'red-oak', name: 'Red Oak', basicValue: 2.15 },
  { id: 'rosewood', name: 'Rosewood', basicValue: 11.12 },
  { id: 'maple', name: 'Maple', basicValue: 2.44 },
  { id: 'teak', name: 'Teak', basicValue: 8.88 },
  { id: 'cedar', name: 'Cedar', basicValue: 3.15 },
  { id: 'white-ash', name: 'White Ash', basicValue: 2.58 },
  { id: 'white-oak', name: 'White Oak', basicValue: 3.53 },
  { id: 'white-pine', name: 'White Pine', basicValue: 1.85 },
  { id: 'yellow-birch', name: 'Yellow Birch', basicValue: 3.18 },
] as const;

export function createDefaultInput(): TreeValueInput {
  return {
    speciesId: 'beech',
    circumferenceCm: '',
    heightM: '',
  };
}

export function createEmptyInput(): TreeValueInput {
  return createDefaultInput();
}
