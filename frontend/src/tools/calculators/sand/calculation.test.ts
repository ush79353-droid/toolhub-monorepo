import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateSand } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('sand', () => {
  it('uses Omni density 1601.948 without waste', () => {
    const r = calculateSand({
      lengthM: 10,
      widthM: 0.8,
      depthCm: 7.5,
      wastePct: 0,
      pricePerTonne: null,
      pricePerM3: null,
    });
    assert.equal(r.volumeM3, 0.6);
    assert.ok(Math.abs(r.weightKg - 961.1688) < 1e-4);
    assert.ok(Math.abs(r.weightT - 0.9611688) < 1e-6);
  });

  it('1 tonne occupies ≈0.624 m³ at preset density', () => {
    const r = calculateSand({
      lengthM: 1,
      widthM: 1,
      depthCm: 62.4,
      wastePct: 0,
      pricePerTonne: null,
      pricePerM3: null,
    });
    assert.ok(Math.abs(r.volumeM3 - 0.624) < 1e-9);
    assert.ok(Math.abs(r.weightT - 1) < 0.001);
  });
});

const example = calculateSand({
  lengthM: WORKED_EXAMPLE.inputs.lengthM,
  widthM: WORKED_EXAMPLE.inputs.widthM,
  depthCm: WORKED_EXAMPLE.inputs.depthCm,
  wastePct: WORKED_EXAMPLE.inputs.wastePct,
  pricePerTonne: WORKED_EXAMPLE.inputs.pricePerTonne,
  pricePerM3: WORKED_EXAMPLE.inputs.pricePerM3,
});
assert.ok(Math.abs(example.densityKgM3 - WORKED_EXAMPLE.outputs.densityKgM3) < 1e-6);
assert.ok(Math.abs(example.areaM2 - WORKED_EXAMPLE.outputs.areaM2) < 1e-6);
assert.ok(Math.abs(example.rawVolumeM3 - WORKED_EXAMPLE.outputs.rawVolumeM3) < 1e-6);
assert.ok(Math.abs(example.volumeM3 - WORKED_EXAMPLE.outputs.volumeM3) < 1e-6);
assert.ok(Math.abs(example.weightKg - WORKED_EXAMPLE.outputs.weightKg) < 1e-6);
assert.ok(Math.abs(example.weightT - WORKED_EXAMPLE.outputs.weightT) < 1e-6);
assert.equal(example.totalCostPkr, WORKED_EXAMPLE.outputs.totalCostPkr);
assert.equal(example.costBasis, WORKED_EXAMPLE.outputs.costBasis);
assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);

console.log('sand calculation.test.ts: worked example locked');
