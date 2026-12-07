/**
 * Omni DNA↔mRNA transcription + translation.
 * DNA→mRNA (template pairing): A→U, T→A, C→G, G→C
 * mRNA→DNA: U→A, A→T, G→C, C→G
 * Protein from mRNA codons (standard genetic code, 3-letter).
 * Example: ACGT → mRNA UGCA → CYS
 * https://www.omnicalculator.com/biology/dna-to-mrna
 */

import type { DnaToMrnaResult } from './types';

export const SOURCE_NOTE =
  'Omni template pairing DNA→mRNA A→U T→A C→G G→C; standard codon table for protein.';

export const DISCLAIMER =
  'Ignores spaces/punctuation. Ambiguous bases are not translated. Educational only — not a clinical assay.';

/** Standard RNA codon → 3-letter amino acid (STOP for terminators). */
export const CODON_TABLE: Record<string, string> = {
  UUU: 'PHE',
  UUC: 'PHE',
  UUA: 'LEU',
  UUG: 'LEU',
  CUU: 'LEU',
  CUC: 'LEU',
  CUA: 'LEU',
  CUG: 'LEU',
  AUU: 'ILE',
  AUC: 'ILE',
  AUA: 'ILE',
  AUG: 'MET',
  GUU: 'VAL',
  GUC: 'VAL',
  GUA: 'VAL',
  GUG: 'VAL',
  UCU: 'SER',
  UCC: 'SER',
  UCA: 'SER',
  UCG: 'SER',
  CCU: 'PRO',
  CCC: 'PRO',
  CCA: 'PRO',
  CCG: 'PRO',
  ACU: 'THR',
  ACC: 'THR',
  ACA: 'THR',
  ACG: 'THR',
  GCU: 'ALA',
  GCC: 'ALA',
  GCA: 'ALA',
  GCG: 'ALA',
  UAU: 'TYR',
  UAC: 'TYR',
  UAA: 'STOP',
  UAG: 'STOP',
  CAU: 'HIS',
  CAC: 'HIS',
  CAA: 'GLN',
  CAG: 'GLN',
  AAU: 'ASN',
  AAC: 'ASN',
  AAA: 'LYS',
  AAG: 'LYS',
  GAU: 'ASP',
  GAC: 'ASP',
  GAA: 'GLU',
  GAG: 'GLU',
  UGU: 'CYS',
  UGC: 'CYS',
  UGA: 'STOP',
  UGG: 'TRP',
  CGU: 'ARG',
  CGC: 'ARG',
  CGA: 'ARG',
  CGG: 'ARG',
  AGU: 'SER',
  AGC: 'SER',
  AGA: 'ARG',
  AGG: 'ARG',
  GGU: 'GLY',
  GGC: 'GLY',
  GGA: 'GLY',
  GGG: 'GLY',
};

const DNA_TO_MRNA: Record<string, string> = {
  A: 'U',
  T: 'A',
  C: 'G',
  G: 'C',
};

const MRNA_TO_DNA: Record<string, string> = {
  U: 'A',
  A: 'T',
  G: 'C',
  C: 'G',
};

function extractSeq(
  raw: string,
  alphabet: Set<string>,
): { cleaned: string; invalid: string[] } {
  const invalid = new Set<string>();
  let cleaned = '';
  for (const ch of raw.toUpperCase()) {
    if (/\s/.test(ch) || ch === '-' || ch === '_') continue;
    if (alphabet.has(ch)) cleaned += ch;
    else if (/[A-Z0-9]/.test(ch)) invalid.add(ch);
  }
  return { cleaned, invalid: [...invalid].sort() };
}

export function translateMrna(mrna: string): string {
  const acids: string[] = [];
  for (let i = 0; i + 3 <= mrna.length; i += 3) {
    const codon = mrna.slice(i, i + 3);
    const aa = CODON_TABLE[codon];
    if (!aa) {
      acids.push('?');
      continue;
    }
    acids.push(aa);
    if (aa === 'STOP') break;
  }
  return acids.join('-');
}

export function calculateDnaToMrna(input: {
  direction: 'dna_to_mrna' | 'mrna_to_dna';
  sequence: string;
}): DnaToMrnaResult {
  if (input.direction === 'dna_to_mrna') {
    const { cleaned, invalid } = extractSeq(
      input.sequence,
      new Set(['A', 'C', 'G', 'T']),
    );
    if (!cleaned) {
      throw new Error(
        invalid.length
          ? `No valid DNA bases (A/C/G/T). Invalid: ${invalid.join(', ')}`
          : 'Enter a DNA sequence (A/C/G/T).',
      );
    }
    const mrna = [...cleaned].map((b) => DNA_TO_MRNA[b]).join('');
    const protein = translateMrna(mrna);
    return {
      cleanedInput: cleaned,
      dnaSequence: cleaned,
      mrnaSequence: mrna,
      protein,
      invalidChars: invalid,
      interpretation: `DNA ${cleaned} → mRNA ${mrna}${protein ? ` → ${protein}` : ''}.`,
      sourceNote: SOURCE_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  const { cleaned, invalid } = extractSeq(
    input.sequence,
    new Set(['A', 'C', 'G', 'U']),
  );
  if (!cleaned) {
    throw new Error(
      invalid.length
        ? `No valid mRNA bases (A/C/G/U). Invalid: ${invalid.join(', ')}`
        : 'Enter an mRNA sequence (A/C/G/U).',
    );
  }
  const dna = [...cleaned].map((b) => MRNA_TO_DNA[b]).join('');
  const protein = translateMrna(cleaned);
  return {
    cleanedInput: cleaned,
    dnaSequence: dna,
    mrnaSequence: cleaned,
    protein,
    invalidChars: invalid,
    interpretation: `mRNA ${cleaned} → DNA ${dna}${protein ? ` → ${protein}` : ''}.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
