export interface ProteinPreset {
  id: string;
  label: string;
  extinctionMolar: number | null;
  molecularWeightGPerMol: number | null;
}

/** Omni biology/protein-concentration dataset (ε M⁻¹·cm⁻¹, MW g/mol). */
export const PROTEIN_PRESETS: readonly ProteinPreset[] = [
  { id: 'aldose', label: 'Aldose', extinctionMolar: 34380, molecularWeightGPerMol: 38994 },
  { id: 'apc', label: 'APC – Allophycocyanin', extinctionMolar: 700000, molecularWeightGPerMol: 105000 },
  { id: 'atp', label: 'ATP', extinctionMolar: 15400, molecularWeightGPerMol: 507.2 },
  { id: 'bsa', label: 'BSA – Bovine Serum Albumin', extinctionMolar: 43824, molecularWeightGPerMol: 66463 },
  { id: 'cys', label: 'Cysteine (CYS)', extinctionMolar: 120, molecularWeightGPerMol: 121.16 },
  { id: 'igg', label: 'IgG – Immunoglobulin G', extinctionMolar: 210000, molecularWeightGPerMol: 150000 },
  { id: 'insulin', label: 'Insulin', extinctionMolar: 6335, molecularWeightGPerMol: 5734 },
  { id: 'lysozyme', label: 'Lysozyme', extinctionMolar: 37901, molecularWeightGPerMol: 14000 },
  { id: 'pe', label: 'PE – Phycoerythrin', extinctionMolar: 1960000, molecularWeightGPerMol: 240000 },
  { id: 'phe', label: 'Phenylalanine (PHE)', extinctionMolar: 200, molecularWeightGPerMol: 165.19 },
  { id: 'rnase', label: 'RNAse A', extinctionMolar: 9440, molecularWeightGPerMol: 13700 },
  { id: 'streptavidin', label: 'Streptavidin', extinctionMolar: 176000, molecularWeightGPerMol: 55000 },
  { id: 'trp', label: 'Tryptophan (TRP)', extinctionMolar: 5690, molecularWeightGPerMol: 204.23 },
  { id: 'tyr', label: 'Tyrosine (TYR)', extinctionMolar: 1280, molecularWeightGPerMol: 181 },
  { id: 'custom', label: 'Custom protein', extinctionMolar: null, molecularWeightGPerMol: null },
] as const;

export interface ProteinConcentrationInput {
  proteinId: string;
  extinctionMolar: string;
  molecularWeightGPerMol: string;
  absorbance: string;
  pathlengthCm: string;
  dilutionFactor: string;
}

export interface ProteinConcentrationResult {
  concentrationMgPerMl: number;
  molarConcentrationUM: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type ProteinConcentrationFieldErrors = Partial<
  Record<keyof ProteinConcentrationInput | 'form', string>
>;

export function createDefaultInput(): ProteinConcentrationInput {
  const igg = PROTEIN_PRESETS.find((p) => p.id === 'igg')!;
  return {
    proteinId: 'igg',
    extinctionMolar: String(igg.extinctionMolar),
    molecularWeightGPerMol: String(igg.molecularWeightGPerMol),
    absorbance: '1',
    pathlengthCm: '1',
    dilutionFactor: '1',
  };
}

export function createEmptyInput(): ProteinConcentrationInput {
  return {
    proteinId: 'igg',
    extinctionMolar: '',
    molecularWeightGPerMol: '',
    absorbance: '',
    pathlengthCm: '1',
    dilutionFactor: '1',
  };
}
