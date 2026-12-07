import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDnaToMrna, translateMrna } from './calculation';

describe('dna-to-mrna', () => {
  it('Omni ACGT → UGCA → CYS', () => {
    const r = calculateDnaToMrna({
      direction: 'dna_to_mrna',
      sequence: 'ACGT',
    });
    assert.equal(r.mrnaSequence, 'UGCA');
    assert.equal(r.protein, 'CYS');
  });

  it('mRNA to DNA reverse pairing', () => {
    const r = calculateDnaToMrna({
      direction: 'mrna_to_dna',
      sequence: 'UGCA',
    });
    assert.equal(r.dnaSequence, 'ACGT');
  });

  it('translates stop codon', () => {
    assert.equal(translateMrna('UGUUAA'), 'CYS-STOP');
  });
});
