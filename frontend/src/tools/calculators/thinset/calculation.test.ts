import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateThinset, DEFAULT_DENSITY_KG_M3 } from './calculation';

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
});
