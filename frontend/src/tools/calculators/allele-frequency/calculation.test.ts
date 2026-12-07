import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateAlleleFrequency } from './calculation';

describe('allele-frequency', () => {
  it('1 in 2500 (cystic fibrosis sample) → q=0.02, p=0.98', () => {
    const r = calculateAlleleFrequency({
      occurrence: 2500,
      mode: 'proportion',
    });
    assert.equal(r.diseaseFrequency, 0.0004);
    assert.ok(Math.abs(r.q - 0.02) < 1e-9);
    assert.ok(Math.abs(r.p - 0.98) < 1e-9);
    assert.ok(Math.abs(r.twoPq - 0.0392) < 1e-9);
    assert.ok(Math.abs(r.pSquared + r.twoPq + r.qSquared - 1) < 1e-9);
  });

  it('1% affected → q=0.1, p=0.9', () => {
    const r = calculateAlleleFrequency({
      occurrence: 1,
      mode: 'percentage',
    });
    assert.ok(Math.abs(r.diseaseFrequency - 0.01) < 1e-12);
    assert.ok(Math.abs(r.q - 0.1) < 1e-9);
    assert.ok(Math.abs(r.p - 0.9) < 1e-9);
  });

  it('1 in 1,000,000 → q=0.001, carrier ≈ 1 in 501', () => {
    const r = calculateAlleleFrequency({
      occurrence: 1_000_000,
      mode: 'proportion',
    });
    assert.ok(Math.abs(r.q - 0.001) < 1e-9);
    assert.ok(Math.abs(r.p - 0.999) < 1e-9);
    assert.ok(r.carrierOneIn != null);
    assert.ok(Math.abs(r.carrierOneIn! - 1 / (2 * 0.999 * 0.001)) < 1e-3);
  });
});
