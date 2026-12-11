import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDnaToMrna, translateMrna } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

describe('worked example lock', () => {
  it('matches WORKED_EXAMPLE literals', () => {
    const r = calculateDnaToMrna({ ...WORKED_EXAMPLE.inputs });
    assert.equal(r.cleanedInput, WORKED_EXAMPLE.outputs.cleanedInput);
    assert.equal(r.dnaSequence, WORKED_EXAMPLE.outputs.dnaSequence);
    assert.equal(r.mrnaSequence, WORKED_EXAMPLE.outputs.mrnaSequence);
    assert.equal(r.protein, WORKED_EXAMPLE.outputs.protein);
    assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
