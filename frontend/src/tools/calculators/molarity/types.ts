/**
 * Molarity Calculator — solve any one of mass, MW, volume, concentration.
 */

export type MassUnit = 'g' | 'mg' | 'kg' | 'ug';
export type MolecularWeightUnit = 'g_per_mol' | 'kg_per_mol' | 'mg_per_mmol';
export type VolumeUnit = 'L' | 'mL' | 'uL' | 'm3';
export type ConcentrationUnit = 'M' | 'mM' | 'uM' | 'nM';

export type MolarityVariable = 'mass' | 'molecularWeight' | 'volume' | 'concentration';

export interface MolarityInput {
  mass: string;
  massUnit: MassUnit;
  molecularWeight: string;
  molecularWeightUnit: MolecularWeightUnit;
  volume: string;
  volumeUnit: VolumeUnit;
  concentration: string;
  concentrationUnit: ConcentrationUnit;
  selectedChemical: string;
}

export interface MolarityBase {
  massG: number;
  molecularWeightGPerMol: number;
  volumeL: number;
  concentrationM: number;
}

export interface MolarityResult {
  calculated: MolarityVariable;
  known: readonly MolarityVariable[];
  base: MolarityBase;
  display: {
    mass: number;
    molecularWeight: number;
    volume: number;
    concentration: number;
  };
  massUnit: MassUnit;
  molecularWeightUnit: MolecularWeightUnit;
  volumeUnit: VolumeUnit;
  concentrationUnit: ConcentrationUnit;
  formulaUsed: string;
  breakdown: string;
  primaryLabel: string;
  primaryValue: number;
  primaryUnit: string;
  summaryText: string;
}

export interface MolarityFieldErrors {
  form?: string;
  mass?: string;
  molecularWeight?: string;
  volume?: string;
  concentration?: string;
}

export const MODEL_NOTE =
  'Provide exactly three values and leave one field empty. Inputs convert to g, g/mol, L, and mol/L before solving, then convert back to your selected units.';

export const DISCLAIMER =
  'Educational molarity helper. Real lab prep may require purity corrections, temperature effects on volume, and analytical verification.';

export const GUIDANCE_NOTE =
  'Please provide any three values below to calculate the fourth value in the molarity equation: M = m / (MW × V).';

export const EMPTY_RESULT_MESSAGE =
  'Please provide exactly three values to calculate the fourth variable.';

export function createDefaultInput(): MolarityInput {
  return {
    mass: '100',
    massUnit: 'g',
    molecularWeight: '58.44',
    molecularWeightUnit: 'g_per_mol',
    volume: '2',
    volumeUnit: 'L',
    concentration: '',
    concentrationUnit: 'M',
    selectedChemical: '',
  };
}

export function createBlankInput(): MolarityInput {
  return {
    mass: '',
    massUnit: 'g',
    molecularWeight: '',
    molecularWeightUnit: 'g_per_mol',
    volume: '',
    volumeUnit: 'L',
    concentration: '',
    concentrationUnit: 'M',
    selectedChemical: '',
  };
}

export const MASS_UNIT_LABEL: Record<MassUnit, string> = {
  g: 'g [gram]',
  mg: 'mg [milligram]',
  kg: 'kg [kilogram]',
  ug: 'µg [microgram]',
};

export const MASS_UNIT_SHORT: Record<MassUnit, string> = {
  g: 'g',
  mg: 'mg',
  kg: 'kg',
  ug: 'µg',
};

export const MW_UNIT_LABEL: Record<MolecularWeightUnit, string> = {
  g_per_mol: 'g/mol [gram/mole]',
  kg_per_mol: 'kg/mol [kilogram/mole]',
  mg_per_mmol: 'mg/mmol [milligram/millimole]',
};

export const MW_UNIT_SHORT: Record<MolecularWeightUnit, string> = {
  g_per_mol: 'g/mol',
  kg_per_mol: 'kg/mol',
  mg_per_mmol: 'mg/mmol',
};

export const VOLUME_UNIT_LABEL: Record<VolumeUnit, string> = {
  L: 'L [liter]',
  mL: 'mL [milliliter]',
  uL: 'µL [microliter]',
  m3: 'm³ [cubic meter]',
};

export const VOLUME_UNIT_SHORT: Record<VolumeUnit, string> = {
  L: 'L',
  mL: 'mL',
  uL: 'µL',
  m3: 'm³',
};

export const CONC_UNIT_LABEL: Record<ConcentrationUnit, string> = {
  M: 'M [molar, mole/liter]',
  mM: 'mM [millimolar]',
  uM: 'µM [micromolar]',
  nM: 'nM [nanomolar]',
};

export const CONC_UNIT_SHORT: Record<ConcentrationUnit, string> = {
  M: 'M',
  mM: 'mM',
  uM: 'µM',
  nM: 'nM',
};

export const VARIABLE_LABEL: Record<MolarityVariable, string> = {
  mass: 'Mass',
  molecularWeight: 'Molecular Weight',
  volume: 'Volume',
  concentration: 'Concentration',
};
