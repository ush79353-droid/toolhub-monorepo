import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { IN_TO_CM, calculateCompost } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('compost', () => {
  it('Omni garden heavy: 10×5 ft @ 2 in → ≈8.33 cu ft', () => {
    const lengthM = 10 * 0.3048;
    const widthM = 5 * 0.3048;
    const r = calculateCompost({
      lengthM,
      widthM,
      surfaceType: 'garden_high',
    });
    assert.ok(Math.abs(r.depthCm - 2 * IN_TO_CM) < 1e-9);
    // 50 ft² × 2/12 ft = 8.333… cu ft
    assert.ok(Math.abs(r.volumeCuFt - 50 * (2 / 12)) < 0.02);
  });

  it('custom depth + PKR cost', () => {
    const r = calculateCompost({
      lengthM: 2,
      widthM: 3,
      surfaceType: 'custom',
      depthCm: 5,
      pricePerM3: 1000,
    });
    assert.equal(r.areaM2, 6);
    assert.ok(Math.abs(r.volumeM3 - 0.3) < 1e-9);
    assert.equal(r.totalCostPkr, 300);
  });

  it('rejects non-positive dims', () => {
    assert.throws(() =>
      calculateCompost({
        lengthM: 0,
        widthM: 2,
        surfaceType: 'custom',
        depthCm: 5,
      }),
    );
  });
});

{
  const r = calculateCompost({
    lengthM: WORKED_EXAMPLE.inputs.lengthM,
    widthM: WORKED_EXAMPLE.inputs.widthM,
    surfaceType: WORKED_EXAMPLE.inputs.surfaceType,
  });
  assert.ok(Math.abs(r.areaM2 - WORKED_EXAMPLE.outputs.areaM2) < 1e-6);
  assert.ok(Math.abs(r.depthCm - WORKED_EXAMPLE.outputs.depthCm) < 1e-6);
  assert.ok(Math.abs(r.volumeM3 - WORKED_EXAMPLE.outputs.volumeM3) < 1e-6);
  assert.ok(Math.abs(r.volumeCuFt - WORKED_EXAMPLE.outputs.volumeCuFt) < 1e-6);
  assert.ok(Math.abs(r.bags1CuFt - WORKED_EXAMPLE.outputs.bags1CuFt) < 1e-6);
  assert.ok(Math.abs(r.weightKg - WORKED_EXAMPLE.outputs.weightKg) < 1e-6);
  assert.ok(Math.abs(r.weightLb - WORKED_EXAMPLE.outputs.weightLb) < 1e-6);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('compost calculation.test.ts: worked-example assertions passed');
