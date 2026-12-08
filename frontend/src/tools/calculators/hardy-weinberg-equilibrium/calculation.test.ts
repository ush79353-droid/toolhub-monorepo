import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateHardyWeinberg,
  genotypeFrequencies,
} from './calculation';

describe('hardy-weinberg-equilibrium', () => {
  it('2-allele genotypes', () => {
    const g = genotypeFrequencies([0.6, 0.4]);
    assert.equal(g.find((x) => x.label === 'pp')?.frequency, 0.36);
    assert.equal(g.find((x) => x.label === 'pq')?.frequency, 0.48);
    assert.equal(g.find((x) => x.label === 'qq')?.frequency, 0.16);
  });

  it('carrier mode from 1 in 10000', () => {
    const r = calculateHardyWeinberg({
      mode: 'carrier',
      alleleCount: 2,
      frequencies: [],
      diseaseOneInN: 10000,
    });
    assert.ok(r.alleleQ != null && Math.abs(r.alleleQ - 0.01) < 1e-9);
    assert.ok(r.carrierFrequency != null);
    assert.ok(Math.abs(r.carrierFrequency - 2 * 0.99 * 0.01) < 1e-9);
  });
});
