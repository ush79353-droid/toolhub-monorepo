import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDihybridCross } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('dihybrid-cross', () => {
  it('AaBb × AaBb → classic genotype percents', () => {
    const r = calculateDihybridCross({
      motherA: 'Aa',
      motherB: 'Bb',
      fatherA: 'Aa',
      fatherB: 'Bb',
    });
    const by = Object.fromEntries(
      r.genotypeShares.map((g) => [g.genotype, g.percent]),
    );
    assert.equal(by.AABB, 6.25);
    assert.equal(by.AABb, 12.5);
    assert.equal(by.AAbb, 6.25);
    assert.equal(by.AaBB, 12.5);
    assert.equal(by.AaBb, 25);
    assert.equal(by.Aabb, 12.5);
    assert.equal(by.aaBB, 6.25);
    assert.equal(by.aaBb, 12.5);
    assert.equal(by.aabb, 6.25);
    const sum = r.genotypeShares.reduce((s, g) => s + g.percent, 0);
    assert.ok(Math.abs(sum - 100) < 1e-6);
  });

  it('gametes for AaBb are AB,Ab,aB,ab', () => {
    const r = calculateDihybridCross({
      motherA: 'Aa',
      motherB: 'Bb',
      fatherA: 'AA',
      fatherB: 'BB',
    });
    assert.deepEqual(r.motherGametes, ['AB', 'Ab', 'aB', 'ab']);
  });
});

{
  const actual = calculateDihybridCross(WORKED_EXAMPLE.inputs);
  assert.deepEqual(actual.motherGametes, [...WORKED_EXAMPLE.outputs.motherGametes]);
  assert.deepEqual(actual.fatherGametes, [...WORKED_EXAMPLE.outputs.fatherGametes]);
  const byGeno = Object.fromEntries(
    actual.genotypeShares.map((g) => [g.genotype, g.percent]),
  );
  for (const [geno, pct] of Object.entries(WORKED_EXAMPLE.outputs.genotypePercents)) {
    assert.ok(Math.abs((byGeno[geno] ?? NaN) - pct) < 1e-6);
  }
  const byPheno = Object.fromEntries(
    actual.phenotypeShares.map((p) => [p.phenotype, p.percent]),
  );
  for (const [pheno, pct] of Object.entries(WORKED_EXAMPLE.outputs.phenotypePercents)) {
    assert.ok(Math.abs((byPheno[pheno] ?? NaN) - pct) < 1e-6);
  }
  assert.equal(actual.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
