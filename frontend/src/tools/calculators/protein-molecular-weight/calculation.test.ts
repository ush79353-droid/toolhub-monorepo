import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateProteinMolecularWeight } from './calculation';
import { createDefaultInput, createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('protein molecular weight', () => {
  it('default Ala → 89.09 u / 0.089 kDa', () => {
    const r = calculateProteinMolecularWeight(createDefaultInput());
    assert.equal(r.massDa, 89.09);
    assert.equal(r.massKDa, 0.089);
    assert.equal(r.sequenceSymbols, 'Ala');
  });

  it('Ala-Gly subtracts one water (18.01)', () => {
    const residues = createEmptyInput().residues;
    residues[0] = 'A';
    residues[1] = 'G';
    const r = calculateProteinMolecularWeight({ residues });
    // 89.094 + 75.067 - 18.01 = 146.151 → 146.15
    assert.equal(r.massDa, 146.15);
    assert.equal(r.sequenceSymbols, 'Ala Gly');
  });

  it('rejects empty sequence', () => {
    assert.throws(() =>
      calculateProteinMolecularWeight(createEmptyInput()),
    );
  });
});

{
  const example = calculateProteinMolecularWeight({
    residues: [...WORKED_EXAMPLE.inputs.residues],
  });
  assert.equal(example.massDa, WORKED_EXAMPLE.outputs.massDa);
  assert.equal(example.massKDa, WORKED_EXAMPLE.outputs.massKDa);
  assert.equal(
    example.sequenceSymbols,
    WORKED_EXAMPLE.outputs.sequenceSymbols,
  );
  assert.equal(example.residueCount, WORKED_EXAMPLE.outputs.residueCount);
}

console.log('protein-molecular-weight calculation.test.ts: ok');
