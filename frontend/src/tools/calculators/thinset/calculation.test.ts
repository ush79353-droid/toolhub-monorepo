import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateThinset, DEFAULT_DENSITY_KG_M3 } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('thinset', () => {
  it('Omni 6 m² × 4 mm example → 2×20 kg bags', () => {
    // V=0.024; wet=2162×0.024×1.1=57.0768; dry=28.5384; ceil(28.5384/20)=2
    const r = calculateThinset({
      areaM2: 6,
      thicknessMm: 4,
      wastagePercent: 10,
      weightPerBagKg: 20,
      costPerBagPkr: 0,
      trowelNote: 'U-notch',
    });
    assert.equal(r.volumeM3, 0.024);
    assert.equal(r.densityKgM3, DEFAULT_DENSITY_KG_M3);
    assert.ok(Math.abs(r.wetWeightKg - 57.0768) < 1e-3);
    assert.ok(Math.abs(r.dryWeightKg - 28.5384) < 1e-3);
    assert.equal(r.bagsNeeded, 2);
  });

  it('100 ft² × 1/8 in ≈ Omni 2 bags @ 50 lb', () => {
    const areaM2 = 100 * 0.09290304;
    const thicknessMm = (1 / 8) * 25.4;
    const r = calculateThinset({
      areaM2,
      thicknessMm,
      wastagePercent: 10,
      weightPerBagKg: 50 * 0.45359237,
      costPerBagPkr: 0,
      trowelNote: 'square',
    });
    assert.equal(r.bagsNeeded, 2);
  });

  it('cost = bags × price', () => {
    const r = calculateThinset({
      areaM2: 6,
      thicknessMm: 4,
      wastagePercent: 10,
      weightPerBagKg: 20,
      costPerBagPkr: 11100,
      trowelNote: 'U-notch',
    });
    assert.equal(r.totalCostPkr, 22200);
  });

  it('rejects non-positive area', () => {
    assert.throws(() =>
      calculateThinset({
        areaM2: 0,
        thicknessMm: 4,
        wastagePercent: 10,
        weightPerBagKg: 20,
        costPerBagPkr: 0,
        trowelNote: '',
      }),
    );
  });

  it('locks WORKED_EXAMPLE to calculateThinset', () => {
    const worked = calculateThinset(WORKED_EXAMPLE.inputs);
    assert.equal(worked.areaM2, WORKED_EXAMPLE.outputs.areaM2);
    assert.ok(
      Math.abs(worked.thicknessM - WORKED_EXAMPLE.outputs.thicknessM) < 1e-6
    );
    assert.ok(
      Math.abs(worked.volumeM3 - WORKED_EXAMPLE.outputs.volumeM3) < 1e-6
    );
    assert.ok(
      Math.abs(worked.wetWeightKg - WORKED_EXAMPLE.outputs.wetWeightKg) < 1e-6
    );
    assert.ok(
      Math.abs(worked.dryWeightKg - WORKED_EXAMPLE.outputs.dryWeightKg) < 1e-6
    );
    assert.equal(worked.bagsNeeded, WORKED_EXAMPLE.outputs.bagsNeeded);
    assert.equal(worked.totalCostPkr, WORKED_EXAMPLE.outputs.totalCostPkr);
    assert.equal(worked.densityKgM3, WORKED_EXAMPLE.outputs.densityKgM3);
    assert.equal(
      worked.dryMaterialPercent,
      WORKED_EXAMPLE.outputs.dryMaterialPercent
    );
    assert.equal(worked.wastagePercent, WORKED_EXAMPLE.outputs.wastagePercent);
    assert.equal(worked.trowelNote, WORKED_EXAMPLE.outputs.trowelNote);
    assert.equal(worked.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
