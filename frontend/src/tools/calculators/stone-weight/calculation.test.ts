import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateStoneWeight } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('stone-weight', () => {
  it('granite 50×50×5 cm → 33.125 kg / 0.033125 t', () => {
    const r = calculateStoneWeight({
      shape: 'rectangular',
      lengthM: 0.5,
      widthM: 0.5,
      thicknessM: 0.05,
      quantity: 1,
      densityKgM3: 2650,
      pricePerTonne: null,
    });
    assert.ok(Math.abs(r.volumeM3 - 0.0125) < 1e-9);
    assert.ok(Math.abs(r.totalWeightKg - 33.125) < 1e-6);
    assert.ok(Math.abs(r.totalWeightT - 0.033125) < 1e-9);
  });

  it('circular stone area πr² × thickness', () => {
    const r = calculateStoneWeight({
      shape: 'circular',
      radiusM: 0.25,
      thicknessM: 0.1,
      quantity: 2,
      densityKgM3: 2500,
      pricePerTonne: 1000,
    });
    const area = Math.PI * 0.25 * 0.25;
    assert.ok(Math.abs(r.areaM2 - area) < 1e-6);
    assert.ok(Math.abs(r.volumeM3 - area * 0.1) < 1e-6);
    assert.ok(Math.abs(r.totalWeightKg - area * 0.1 * 2500 * 2) < 1e-3);
    assert.ok(r.totalCost != null);
  });

  it('WORKED_EXAMPLE locked to engine', () => {
    const out = calculateStoneWeight(WORKED_EXAMPLE.inputs);
    assert.equal(out.areaM2, WORKED_EXAMPLE.outputs.areaM2);
    assert.ok(Math.abs(out.volumeM3 - WORKED_EXAMPLE.outputs.volumeM3) < 1e-6);
    assert.equal(out.densityKgM3, WORKED_EXAMPLE.outputs.densityKgM3);
    assert.ok(Math.abs(out.weightKg - WORKED_EXAMPLE.outputs.weightKg) < 1e-6);
    assert.ok(
      Math.abs(out.totalWeightKg - WORKED_EXAMPLE.outputs.totalWeightKg) < 1e-6
    );
    assert.ok(
      Math.abs(out.totalWeightT - WORKED_EXAMPLE.outputs.totalWeightT) < 1e-6
    );
    assert.equal(out.totalCost, WORKED_EXAMPLE.outputs.totalCost);
    assert.equal(out.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
