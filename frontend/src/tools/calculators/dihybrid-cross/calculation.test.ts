import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDihybridCross } from './calculation';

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
