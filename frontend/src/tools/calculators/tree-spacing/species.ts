/** Omni Tree type spacing values (feet) from biology/tree-spacing. */
export interface TreeSpacingSpecies {
  id: string;
  name: string;
  spacingFt: number;
}

export const FT_TO_M = 0.3048;
export const M2_PER_ACRE = 4046.8564224;

export const TREE_SPACING_SPECIES: readonly TreeSpacingSpecies[] = [
  { id: 'apple-standard', name: 'Apple tree (standard)', spacingFt: 30 },
  { id: 'alder', name: 'Alder', spacingFt: 6.7 },
  { id: 'american-beech', name: 'American beech', spacingFt: 20 },
  { id: 'american-chestnut', name: 'American chestnut', spacingFt: 28 },
  { id: 'american-elm', name: 'American elm', spacingFt: 20 },
  { id: 'european-beech', name: 'European beech', spacingFt: 24 },
  { id: 'black-cherry', name: 'Black cherry', spacingFt: 18 },
  { id: 'black-locust', name: 'Black locust', spacingFt: 24 },
  { id: 'black-walnut', name: 'Black walnut', spacingFt: 30 },
  { id: 'common-juniper', name: 'Common juniper', spacingFt: 6 },
  { id: 'cottonwood', name: 'Cottonwood', spacingFt: 21 },
  { id: 'douglas-fir', name: 'Douglas fir', spacingFt: 16 },
  { id: 'dutch-elm', name: 'Dutch elm', spacingFt: 24 },
  { id: 'eucalyptus', name: 'Eucalyptus', spacingFt: 25 },
  { id: 'hornbeam', name: 'Hornbeam tree', spacingFt: 15 },
  { id: 'hybrid-poplar', name: 'Hybrid poplar', spacingFt: 15 },
  { id: 'linden', name: 'Linden', spacingFt: 25 },
  { id: 'loblolly-pine', name: 'Loblolly pine', spacingFt: 12 },
  { id: 'mahogany', name: 'Mahogany', spacingFt: 25 },
  { id: 'maple', name: 'Maple tree', spacingFt: 25 },
  { id: 'norway-spruce', name: 'Norway spruce', spacingFt: 10 },
  { id: 'paper-birch', name: 'Paper birch', spacingFt: 17 },
  { id: 'paulownia', name: 'Paulownia', spacingFt: 16 },
  { id: 'pear', name: 'Pear tree', spacingFt: 20 },
  { id: 'red-oak', name: 'Red oak', spacingFt: 23 },
  { id: 'rosewood', name: 'Rosewood', spacingFt: 23 },
  { id: 'rowan', name: 'Rowan & mountain ash', spacingFt: 22.97 },
  { id: 'scots-pine', name: 'Scots pine', spacingFt: 16 },
  { id: 'western-red-cedar', name: 'Western red cedar', spacingFt: 18 },
  { id: 'white-oak', name: 'White oak', spacingFt: 26 },
  { id: 'white-pine', name: 'White pine', spacingFt: 20 },
  { id: 'weeping-willow', name: 'Weeping willow', spacingFt: 30 },
  { id: 'yellow-birch', name: 'Yellow birch', spacingFt: 21 },
] as const;

export function spacingMetersForSpecies(id: string): number | null {
  const s = TREE_SPACING_SPECIES.find((x) => x.id === id);
  return s ? s.spacingFt * FT_TO_M : null;
}
