import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateAlleleFrequency } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

{
  const example = calculateAlleleFrequency(WORKED_EXAMPLE.inputs);
  assert.ok(
    Math.abs(
      example.diseaseFrequency - WORKED_EXAMPLE.outputs.diseaseFrequency,
    ) < 1e-6,
  );
  assert.ok(Math.abs(example.p - WORKED_EXAMPLE.outputs.p) < 1e-6);
  assert.ok(Math.abs(example.q - WORKED_EXAMPLE.outputs.q) < 1e-6);
  assert.ok(
    Math.abs(example.pSquared - WORKED_EXAMPLE.outputs.pSquared) < 1e-6,
  );
  assert.ok(Math.abs(example.twoPq - WORKED_EXAMPLE.outputs.twoPq) < 1e-6);
  assert.ok(
    Math.abs(example.qSquared - WORKED_EXAMPLE.outputs.qSquared) < 1e-6,
  );
  assert.ok(
    Math.abs(
      (example.carrierOneIn ?? NaN) - WORKED_EXAMPLE.outputs.carrierOneIn,
    ) < 1e-6,
  );
}

console.log('allele-frequency calculation.test.ts: ok');
