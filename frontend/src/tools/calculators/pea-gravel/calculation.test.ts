import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculatePeaGravel } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('pea-gravel', () => {
  it('10×0.8 m × 7.5 cm → 0.6 m³ · 1072.8 kg', () => {
    const r = calculatePeaGravel({
      lengthM: 10,
      widthM: 0.8,
      depthCm: 7.5,
      pricePerTonne: null,
      pricePerM3: null,
    });
    assert.equal(r.volumeM3, 0.6);
    assert.equal(r.weightKg, 1072.8);
    assert.equal(r.weightT, 1.0728);
  });

  it('PKR/m3 cost', () => {
    const r = calculatePeaGravel({
      lengthM: 10,
      widthM: 0.8,
      depthCm: 7.5,
      pricePerTonne: null,
      pricePerM3: 5000,
    });
    assert.equal(r.totalCostPkr, 3000);
    assert.equal(r.costBasis, 'm3');
  });
});

{
  const example = calculatePeaGravel({
    lengthM: WORKED_EXAMPLE.inputs.lengthM,
    widthM: WORKED_EXAMPLE.inputs.widthM,
    depthCm: WORKED_EXAMPLE.inputs.depthCm,
    pricePerTonne: WORKED_EXAMPLE.inputs.pricePerTonne,
    pricePerM3: WORKED_EXAMPLE.inputs.pricePerM3,
  });
  assert.equal(example.densityKgM3, WORKED_EXAMPLE.outputs.densityKgM3);
  assert.equal(example.areaM2, WORKED_EXAMPLE.outputs.areaM2);
  assert.equal(example.volumeM3, WORKED_EXAMPLE.outputs.volumeM3);
  assert.equal(example.weightKg, WORKED_EXAMPLE.outputs.weightKg);
  assert.equal(example.weightT, WORKED_EXAMPLE.outputs.weightT);
  assert.equal(example.totalCostPkr, WORKED_EXAMPLE.outputs.totalCostPkr);
  assert.equal(example.costBasis, WORKED_EXAMPLE.outputs.costBasis);
}

console.log('pea-gravel/calculation.test.ts: ok');
