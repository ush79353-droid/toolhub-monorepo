export interface AminoAcid {
  id: string;
  label: string;
  symbol: string;
  /** Average free amino-acid mass (Da) from Omni. */
  massDa: number;
}

/** Omni biology/protein-molecular-weight residue table. */
export const AMINO_ACIDS: readonly AminoAcid[] = [
  { id: 'A', label: 'Alanine (Ala, A)', symbol: 'Ala', massDa: 89.094 },
  { id: 'R', label: 'Arginine (Arg, R)', symbol: 'Arg', massDa: 174.203 },
  { id: 'N', label: 'Asparagine (Asn, N)', symbol: 'Asn', massDa: 132.119 },
  { id: 'D', label: 'Aspartic acid (Asp, D)', symbol: 'Asp', massDa: 133.104 },
  { id: 'C', label: 'Cysteine (Cys, C)', symbol: 'Cys', massDa: 121.154 },
  { id: 'Q', label: 'Glutamine (Gln, Q)', symbol: 'Gln', massDa: 146.146 },
  { id: 'E', label: 'Glutamic acid (Glu, E)', symbol: 'Glu', massDa: 147.131 },
  { id: 'G', label: 'Glycine (Gly, G)', symbol: 'Gly', massDa: 75.067 },
  { id: 'H', label: 'Histidine (His, H)', symbol: 'His', massDa: 155.156 },
  { id: 'I', label: 'Isoleucine (Ile, I)', symbol: 'Ile', massDa: 131.175 },
  { id: 'L', label: 'Leucine (Leu, L)', symbol: 'Leu', massDa: 131.175 },
  { id: 'K', label: 'Lysine (Lys, K)', symbol: 'Lys', massDa: 146.189 },
  { id: 'M', label: 'Methionine (Met, M)', symbol: 'Met', massDa: 149.208 },
  { id: 'F', label: 'Phenylalanine (Phe, F)', symbol: 'Phe', massDa: 165.192 },
  { id: 'P', label: 'Proline (Pro, P)', symbol: 'Pro', massDa: 115.132 },
  { id: 'S', label: 'Serine (Ser, S)', symbol: 'Ser', massDa: 105.093 },
  { id: 'T', label: 'Threonine (Thr, T)', symbol: 'Thr', massDa: 119.119 },
  { id: 'W', label: 'Tryptophan (Trp, W)', symbol: 'Trp', massDa: 204.228 },
  { id: 'Y', label: 'Tyrosine (Tyr, Y)', symbol: 'Tyr', massDa: 181.191 },
  { id: 'V', label: 'Valine (Val, V)', symbol: 'Val', massDa: 117.148 },
] as const;

export const MAX_RESIDUES = 20;
/** Omni customJs water-loss constant per peptide bond. */
export const WATER_DA = 18.01;

export interface ProteinMolecularWeightInput {
  /** Residue ids; empty string = unset. Length up to 20. */
  residues: string[];
}

export interface ProteinMolecularWeightResult {
  massDa: number;
  massKDa: number;
  sequenceSymbols: string;
  residueCount: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type ProteinMolecularWeightFieldErrors = Partial<
  Record<'residues' | 'form', string>
>;

export function createDefaultInput(): ProteinMolecularWeightInput {
  return { residues: ['A', ...Array.from({ length: 19 }, () => '')] };
}

export function createEmptyInput(): ProteinMolecularWeightInput {
  return { residues: Array.from({ length: 20 }, () => '') };
}
