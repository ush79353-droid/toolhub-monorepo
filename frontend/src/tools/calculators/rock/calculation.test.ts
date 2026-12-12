import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateRock } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('rock', () => {
  it('rectangular gravel fill without waste', () => {
    const r = calculateRock({
      lengthM: 4,
      widthM: 2,
      depthCm: 10,
      wastePct: 0,
      pricePerTonne: null,
    });
    // V = 8 × 0.1 = 0.8 m³; mass = 0.8 × 1800 = 1440 kg
    assert.equal(r.volumeM3, 0.8);
    assert.equal(r.weightKg, 1440);
    assert.equal(r.finalWeightKg, 1440);
  });

  it('applies 10% waste to final weight', () => {
    const r = calculateRock({
      lengthM: 4,
      widthM: 2,
      depthCm: 10,
      wastePct: 10,
      pricePerTonne: 1000,
    });
    assert.equal(r.finalWeightKg, 1584);
    assert.equal(r.finalWeightT, 1.584);
    assert.equal(r.totalCostPkr, 1584);
  });
});

{
  const r = calculateRock(WORKED_EXAMPLE.inputs);
  assert.equal(r.densityKgM3, WORKED_EXAMPLE.outputs.densityKgM3);
  assert.ok(Math.abs(r.areaM2 - WORKED_EXAMPLE.outputs.areaM2) < 1e-6);
  assert.ok(Math.abs(r.volumeM3 - WORKED_EXAMPLE.outputs.volumeM3) < 1e-6);
  assert.ok(Math.abs(r.weightKg - WORKED_EXAMPLE.outputs.weightKg) < 1e-6);
  assert.ok(Math.abs(r.weightT - WORKED_EXAMPLE.outputs.weightT) < 1e-6);
  assert.ok(Math.abs(r.finalWeightKg - WORKED_EXAMPLE.outputs.finalWeightKg) < 1e-6);
  assert.ok(Math.abs(r.finalWeightT - WORKED_EXAMPLE.outputs.finalWeightT) < 1e-6);
  assert.equal(r.totalCostPkr, WORKED_EXAMPLE.outputs.totalCostPkr);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
