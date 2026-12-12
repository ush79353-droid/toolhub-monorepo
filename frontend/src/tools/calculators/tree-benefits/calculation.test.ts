import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateTreeBenefits } from './calculation';
import { getBiomassKg } from './presets';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateTreeBenefits', () => {
  it('Mixed, 10 cm circ, 1 tree, 1 year', () => {
    const circ = 10;
    const diameter = circ / Math.PI;
    const biomass = getBiomassKg(diameter, 1);
    const r = calculateTreeBenefits({
      treeType: 1,
      circumferenceCm: circ,
      treeNumber: 1,
      timeYears: 1,
    });
    assert.ok(Math.abs(r.carbonKg - 0.5 * biomass) < 0.02);
    assert.ok(Math.abs(r.oxygenKg - r.carbonKg * (32 / 12)) < 0.02);
    assert.equal(r.waterL, 450);
    assert.equal(r.airConditionerHours, 20);
    assert.equal(r.moneyUsd, 23.56);
  });
});

{
  const r = calculateTreeBenefits({ ...WORKED_EXAMPLE.inputs });
  assert.ok(Math.abs(r.diameterCm - WORKED_EXAMPLE.outputs.diameterCm) < 1e-6);
  assert.ok(Math.abs(r.carbonKg - WORKED_EXAMPLE.outputs.carbonKg) < 1e-6);
  assert.ok(Math.abs(r.oxygenKg - WORKED_EXAMPLE.outputs.oxygenKg) < 1e-6);
  assert.ok(Math.abs(r.waterL - WORKED_EXAMPLE.outputs.waterL) < 1e-6);
  assert.ok(
    Math.abs(
      r.airConditionerHours - WORKED_EXAMPLE.outputs.airConditionerHours,
    ) < 1e-6,
  );
  assert.ok(Math.abs(r.moneyUsd - WORKED_EXAMPLE.outputs.moneyUsd) < 1e-6);
  assert.ok(
    Math.abs(r.planeDistanceKm - WORKED_EXAMPLE.outputs.planeDistanceKm) <
      1e-6,
  );
  assert.ok(
    Math.abs(
      r.peopleDailyOxygen - WORKED_EXAMPLE.outputs.peopleDailyOxygen,
    ) < 1e-6,
  );
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('tree-benefits calculation.test.ts: ok');
