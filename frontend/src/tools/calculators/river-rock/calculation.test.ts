import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateRiverRock } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('river-rock', () => {
  it('applies 5% waste then density 1425', () => {
    const r = calculateRiverRock({
      lengthM: 10,
      widthM: 0.8,
      depthCm: 7.5,
      wastePct: 5,
      pricePerTonne: null,
      pricePerM3: null,
    });
    assert.equal(r.rawVolumeM3, 0.6);
    assert.equal(r.volumeM3, 0.63);
    assert.equal(r.weightKg, 897.75);
    assert.equal(r.weightT, 0.89775);
  });

  it('PKR/m3 cost uses waste-adjusted volume', () => {
    const r = calculateRiverRock({
      lengthM: 10,
      widthM: 0.8,
      depthCm: 7.5,
      wastePct: 5,
      pricePerTonne: null,
      pricePerM3: 5000,
    });
    assert.equal(r.totalCostPkr, 3150);
    assert.equal(r.costBasis, 'm3');
  });
});

{
  const r = calculateRiverRock({ ...WORKED_EXAMPLE.inputs });
  assert.equal(r.densityKgM3, WORKED_EXAMPLE.outputs.densityKgM3);
  assert.equal(r.areaM2, WORKED_EXAMPLE.outputs.areaM2);
  assert.ok(Math.abs(r.rawVolumeM3 - WORKED_EXAMPLE.outputs.rawVolumeM3) < 1e-6);
  assert.ok(Math.abs(r.volumeM3 - WORKED_EXAMPLE.outputs.volumeM3) < 1e-6);
  assert.ok(Math.abs(r.weightKg - WORKED_EXAMPLE.outputs.weightKg) < 1e-6);
  assert.ok(Math.abs(r.weightT - WORKED_EXAMPLE.outputs.weightT) < 1e-6);
  assert.equal(r.totalCostPkr, WORKED_EXAMPLE.outputs.totalCostPkr);
  assert.equal(r.costBasis, WORKED_EXAMPLE.outputs.costBasis);
}
