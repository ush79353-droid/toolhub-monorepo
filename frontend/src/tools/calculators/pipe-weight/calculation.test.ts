import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculatePipeWeight } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('pipe-weight', () => {
  it('Omni FAQ with 7.85 g/cm³: Do=10, t=1, L=10 → ≈221.95 kg', () => {
    const r = calculatePipeWeight({
      densityGCm3: 7.85,
      outerDiameterCm: 10,
      innerDiameterCm: null,
      wallThicknessCm: 1,
      lengthM: 10,
      quantity: 1,
    });
    assert.equal(r.innerDiameterCm, 8);
    assert.equal(Math.round(r.weightPerPipeKg * 100) / 100, 221.95);
  });

  it('prompt mild steel 7.88 g/cm³ same geometry', () => {
    const r = calculatePipeWeight({
      densityGCm3: 7.88,
      outerDiameterCm: 10,
      innerDiameterCm: null,
      wallThicknessCm: 1,
      lengthM: 10,
      quantity: 2,
    });
    assert.equal(Math.round(r.weightPerPipeKg * 100) / 100, 222.8);
    assert.equal(Math.round(r.totalWeightKg * 100) / 100, 445.6);
  });
});

{
  const example = calculatePipeWeight(WORKED_EXAMPLE.inputs);
  assert.equal(example.innerDiameterCm, WORKED_EXAMPLE.outputs.innerDiameterCm);
  assert.ok(Math.abs(example.volumeCm3 - WORKED_EXAMPLE.outputs.volumeCm3) < 1e-6);
  assert.ok(Math.abs(example.volumeM3 - WORKED_EXAMPLE.outputs.volumeM3) < 1e-6);
  assert.ok(
    Math.abs(example.linearDensityKgM - WORKED_EXAMPLE.outputs.linearDensityKgM) <
      1e-6,
  );
  assert.ok(
    Math.abs(example.weightPerPipeKg - WORKED_EXAMPLE.outputs.weightPerPipeKg) <
      1e-6,
  );
  assert.ok(
    Math.abs(example.totalWeightKg - WORKED_EXAMPLE.outputs.totalWeightKg) < 1e-6,
  );
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('pipe-weight/calculation.test.ts: ok');
