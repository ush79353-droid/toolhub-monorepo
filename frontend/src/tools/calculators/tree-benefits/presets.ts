export const TREE_TYPES = [
  { id: '1', name: 'Mixed' },
  { id: '2', name: 'Oak' },
  { id: '3', name: 'Douglas fir' },
  { id: '4', name: 'Red maple' },
  { id: '5', name: 'Loblolly pine' },
  { id: '6', name: 'American beech' },
  { id: '7', name: 'Common birch' },
  { id: '8', name: 'Sugar maple' },
] as const;

export type TreeTypeId = (typeof TREE_TYPES)[number]['id'];

/** Omni circumference presets (cm). */
export const CIRCUMFERENCE_PRESETS = [
  { id: 'lt79', label: '<7.9 in', cm: 10 },
  { id: '79-197', label: '7.9–19.7 in', cm: 35 },
  { id: '201-354', label: '20.1–35.4 in', cm: 70.5 },
  { id: '358-591', label: '35.8–59.1 in', cm: 120.5 },
  { id: '595-748', label: '59.5–74.8 in', cm: 170.5 },
  { id: '752-984', label: '75.2–98.4 in', cm: 220.5 },
  { id: 'gt984', label: '>98.4 in', cm: 300 },
  { id: 'custom', label: 'Custom', cm: null },
] as const;

export type CircumferencePresetId = (typeof CIRCUMFERENCE_PRESETS)[number]['id'];

/** Omni get_biomass(dbh_cm, tree_type). */
export function getBiomassKg(dbhCm: number, treeType: number): number {
  let biomass = 0;
  if (treeType === 1) {
    biomass = Math.pow(2, -1.929 + 2.335 * Math.log2(dbhCm));
  } else if (treeType === 2) {
    biomass = 0.16 * dbhCm * 2.1 + 0.21;
  } else if (treeType === 3) {
    biomass = Math.pow(2, -2.51 + 2.48 * Math.log2(dbhCm));
  } else if (treeType === 4) {
    biomass = Math.pow(10, 2.13 + 2.24 * Math.log10(dbhCm)) * 0.001;
  } else if (treeType === 5) {
    biomass = Math.pow(10, -0.9897 + 2.4486 * Math.log10(dbhCm));
  } else if (treeType === 6) {
    biomass = 0.2013 * Math.pow(dbhCm, 2.3);
  } else if (treeType === 7) {
    biomass = 0.019 * dbhCm * 1.9 + 1.2;
  } else if (treeType === 8) {
    biomass = Math.pow(10, 2.18 + 2.42 * Math.log10(dbhCm)) * 0.001;
  }
  return Math.round(biomass * 100) / 100;
}
