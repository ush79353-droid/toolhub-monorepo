import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateTrihybridCross, gametes } from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateTrihybridCross', () => {
  it('heterozygous defaults → 8 unique gametes and 64 cells', () => {
    const r = calculateTrihybridCross(createDefaultInput());
    assert.equal(r.motherGametes.length, 8);
    assert.deepEqual(r.motherGametes, [
      'ABC',
      'ABc',
      'AbC',
      'Abc',
      'aBC',
      'aBc',
      'abC',
      'abc',
    ]);
    assert.equal(r.square.length, 8);
    assert.equal(r.square[0].length, 8);
    const cellCount = r.genotypeShares.reduce((s, g) => s + g.count, 0);
    assert.equal(cellCount, 64);
  });

  it('AaBbCc × AaBbCc → 27 genotypes; A_B_C_ phenotype 27/64', () => {
    const r = calculateTrihybridCross(createDefaultInput());
    assert.equal(r.genotypeShares.length, 27);
    const pheno = r.phenotypeShares.find((p) => p.phenotype === 'A_B_C_');
    assert.ok(pheno);
    assert.equal(pheno.percent, 42.1875); // 27/64 * 100
  });

  it('AABBCC gametes are only ABC', () => {
    assert.deepEqual(gametes('AA', 'BB', 'CC'), [
      'ABC',
      'ABC',
      'ABC',
      'ABC',
      'ABC',
      'ABC',
      'ABC',
      'ABC',
    ]);
  });
});

{
  const worked = calculateTrihybridCross({ ...WORKED_EXAMPLE.inputs });
  assert.equal(
    worked.genotypeShares.length,
    WORKED_EXAMPLE.outputs.genotypeCount,
  );
  const pheno = worked.phenotypeShares.find((p) => p.phenotype === 'A_B_C_');
  assert.ok(pheno);
  assert.ok(
    Math.abs(pheno.percent - WORKED_EXAMPLE.outputs.dominantPhenotypePercent) <
      1e-6,
  );
  assert.equal(worked.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
