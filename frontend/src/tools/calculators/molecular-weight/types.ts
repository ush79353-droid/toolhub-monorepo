/**
 * Molecular Weight Calculator — formula parse + molar mass.
 */

export interface ElementCount {
  symbol: string;
  name: string;
  count: number;
  atomicWeight: number;
  contribution: number;
  usesRepresentativeMass: boolean;
}

export interface MolecularWeightInput {
  formula: string;
  selectedCompound: string;
}

export interface MolecularWeightResult {
  originalFormula: string;
  normalizedFormula: string;
  leadingCoefficient: number;
  elementCounts: ElementCount[];
  totalAtoms: number;
  uniqueElements: number;
  molecularWeight: number;
  molarMass: number;
  molecularMassU: number;
  formulaText: string;
  summaryText: string;
}

export interface MolecularWeightFieldErrors {
  form?: string;
  formula?: string;
}

export const MODEL_NOTE =
  'MW = Σ(nᵢ × Aᵢ) using conventional/standard atomic weights (g/mol). Relative molecular mass is numerically equal to molar mass in g/mol; molecular mass of one molecule is in u (Da).';

export const DISCLAIMER =
  'Educational chemistry tool. Standard atomic weights are conventional values; some elements use representative mass numbers. Not a substitute for laboratory-certified data.';

export const GUIDANCE_NOTE =
  'Enter a molecular formula (e.g. H2O, Ca(OH)2, CuSO4·5H2O) or pick a common chemical, then Calculate.';

export const EMPTY_RESULT_MESSAGE =
  'Enter a chemical formula, then Calculate.';

export function createDefaultInput(): MolecularWeightInput {
  return {
    formula: 'H2O',
    selectedCompound: 'H2O',
  };
}

export function createBlankInput(): MolecularWeightInput {
  return {
    formula: '',
    selectedCompound: '',
  };
}
