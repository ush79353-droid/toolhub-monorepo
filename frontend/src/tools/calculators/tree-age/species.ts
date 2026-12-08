/** Omni treeSpecies dataset growth factors (biology/tree-age). */
export interface TreeSpeciesOption {
  id: string;
  name: string;
  growthFactor: number;
}

function gf(n: number): number {
  return Math.round(n * 10) / 10;
}

export const TREE_SPECIES: readonly TreeSpeciesOption[] = [
  { id: 'american-beech', name: 'American beech', growthFactor: gf(6) },
  { id: 'american-elm', name: 'American elm', growthFactor: gf(4) },
  { id: 'american-sycamore', name: 'American sycamore', growthFactor: gf(4) },
  { id: 'austrian-pine', name: 'Austrian pine', growthFactor: gf(4.5) },
  { id: 'basswood', name: 'Basswood', growthFactor: gf(3) },
  { id: 'black-cherry', name: 'Black cherry', growthFactor: gf(5) },
  { id: 'black-maple', name: 'Black maple', growthFactor: gf(5) },
  { id: 'black-walnut', name: 'Black walnut', growthFactor: gf(4.5) },
  { id: 'black-willow', name: 'Black willow', growthFactor: gf(2) },
  { id: 'box-elder', name: 'Box elder', growthFactor: gf(3) },
  { id: 'bradford-pear', name: 'Bradford pear', growthFactor: gf(3) },
  {
    id: 'common-horse-chestnut',
    name: 'Common horse chestnut',
    growthFactor: gf(8),
  },
  {
    id: 'colorado-blue-spruce',
    name: 'Colorado blue spruce',
    growthFactor: gf(4.5),
  },
  { id: 'cottonwood', name: 'Cottonwood', growthFactor: gf(2) },
  { id: 'dogwood', name: 'Dogwood', growthFactor: gf(7) },
  { id: 'douglas-fir', name: 'Douglas fir', growthFactor: gf(5) },
  { id: 'european-beech', name: 'European beech', growthFactor: gf(4) },
  {
    id: 'european-white-birch',
    name: 'European white birch',
    growthFactor: gf(5),
  },
  { id: 'green-ash', name: 'Green ash', growthFactor: gf(4) },
  { id: 'honey-locust', name: 'Honey locust', growthFactor: gf(3) },
  { id: 'ironwood', name: 'Ironwood', growthFactor: gf(7) },
  {
    id: 'kentucky-coffee-tree',
    name: 'Kentucky coffee tree',
    growthFactor: gf(3),
  },
  { id: 'littleleaf-linden', name: 'Littleleaf linden', growthFactor: gf(3) },
  { id: 'northern-red-oak', name: 'Northern red oak', growthFactor: gf(4) },
  { id: 'norway-maple', name: 'Norway maple', growthFactor: gf(4.5) },
  { id: 'norway-spruce', name: 'Norway spruce', growthFactor: gf(5) },
  { id: 'pin-oak', name: 'Pin oak', growthFactor: gf(3) },
  { id: 'quaking-aspen', name: 'Quaking aspen', growthFactor: gf(2) },
  { id: 'redbud', name: 'Redbud', growthFactor: gf(7) },
  { id: 'red-maple', name: 'Red maple', growthFactor: gf(4.5) },
  { id: 'river-birch', name: 'River birch', growthFactor: gf(3.5) },
  { id: 'scarlet-oak', name: 'Scarlet oak', growthFactor: gf(4) },
  { id: 'scotch-pine', name: 'Scotch pine', growthFactor: gf(3.5) },
  { id: 'shagbark-hickory', name: 'Shagbark hickory', growthFactor: gf(7.5) },
  { id: 'shingle-oak', name: 'Shingle oak', growthFactor: gf(6) },
  { id: 'shumard-oak', name: 'Shumard oak', growthFactor: gf(3) },
  { id: 'silver-maple', name: 'Silver maple', growthFactor: gf(3) },
  { id: 'sugar-maple', name: 'Sugar maple', growthFactor: gf(5.5) },
  { id: 'sweet-gum', name: 'Sweet gum', growthFactor: gf(4) },
  { id: 'tulip-tree', name: 'Tulip tree', growthFactor: gf(3) },
  { id: 'white-ash', name: 'White ash', growthFactor: gf(5) },
  { id: 'white-fir', name: 'White fir', growthFactor: gf(7.5) },
  { id: 'white-oak', name: 'White oak', growthFactor: gf(5) },
  { id: 'white-pine', name: 'White pine', growthFactor: gf(5) },
  { id: 'yellow-buckeye', name: 'Yellow buckeye', growthFactor: gf(5) },
] as const;

export const DEFAULT_SPECIES_ID = 'american-elm';

export function findSpecies(id: string): TreeSpeciesOption | undefined {
  return TREE_SPECIES.find((s) => s.id === id);
}
