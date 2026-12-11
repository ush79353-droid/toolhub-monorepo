import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateFireGlass } from './calculation';
import { RECYCLED_DENSITY, REFLECTIVE_DENSITY } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('fire-glass', () => {
  it('reflective rectangular screenshot: 50×50×5 cm → ~18.2 kg', () => {
    const r = calculateFireGlass({
      densityGPerCm3: REFLECTIVE_DENSITY,
      shape: 'rectangular',
      lengthCm: 50,
      widthCm: 50,
      sideCm: null,
      diameterCm: null,
      depthCm: 5,
    });
    assert.equal(r.areaCm2, 2500);
    assert.equal(r.volumeCm3, 12500);
    assert.equal(r.weightG, 18246.25);
    assert.equal(Math.round(r.weightKg * 10) / 10, 18.2);
  });

  it('Omni recycled 60 cm square × 7.5 cm → ~39.0 kg', () => {
    const r = calculateFireGlass({
      densityGPerCm3: RECYCLED_DENSITY,
      shape: 'square',
      lengthCm: null,
      widthCm: null,
      sideCm: 60,
      diameterCm: null,
      depthCm: 7.5,
    });
    assert.equal(r.areaCm2, 3600);
    assert.equal(r.volumeCm3, 27000);
    assert.equal(r.weightG, 39015);
    assert.equal(Math.round(r.weightKg * 10) / 10, 39);
  });
});

{
  const r = calculateFireGlass(WORKED_EXAMPLE.inputs);
  assert.ok(Math.abs(r.densityGPerCm3 - WORKED_EXAMPLE.outputs.densityGPerCm3) < 1e-6);
  assert.equal(r.areaCm2, WORKED_EXAMPLE.outputs.areaCm2);
  assert.equal(r.volumeCm3, WORKED_EXAMPLE.outputs.volumeCm3);
  assert.ok(Math.abs(r.weightG - WORKED_EXAMPLE.outputs.weightG) < 1e-6);
  assert.ok(Math.abs(r.weightKg - WORKED_EXAMPLE.outputs.weightKg) < 1e-6);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
