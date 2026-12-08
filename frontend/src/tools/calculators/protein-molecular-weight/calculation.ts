import {
  AMINO_ACIDS,
  WATER_DA,
  type ProteinMolecularWeightInput,
  type ProteinMolecularWeightResult,
} from './types';

function aaById(id: string) {
  return AMINO_ACIDS.find((a) => a.id === id) ?? null;
}

function roundTo(n: number, digits: number): number {
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

/**
 * Omni: sum free AA masses; if count>1 subtract (count-1)*18.01;
 * export Da rounded to 2 dp and kDa to 3 dp.
 */
export function calculateProteinMolecularWeight(
  input: ProteinMolecularWeightInput,
): ProteinMolecularWeightResult {
  const selected = input.residues
    .map((id) => (id ? aaById(id) : null))
    .filter((a): a is NonNullable<typeof a> => a != null);

  if (selected.length === 0) {
    throw new Error('Select at least one amino acid.');
  }

  const sum = selected.reduce((acc, a) => acc + a.massDa, 0);
  const massRaw =
    selected.length === 1 ? sum : sum - (selected.length - 1) * WATER_DA;
  const massDa = roundTo(massRaw, 2);
  const massKDa = roundTo(massDa / 1000, 3);
  const sequenceSymbols = selected.map((a) => a.symbol).join(' ');

  return {
    massDa,
    massKDa,
    sequenceSymbols,
    residueCount: selected.length,
    interpretation: `Molecular weight ${massKDa} kDa = ${massDa} u. Your protein: ${sequenceSymbols}.`,
    sourceNote:
      'Omni Protein Molecular Weight: Σ free AA average masses − 18.01 Da per peptide bond; Da×2 dp, kDa×3 dp.',
    disclaimer:
      'Average isotopic masses for short peptides — not a substitute for mass spectrometry.',
  };
}
