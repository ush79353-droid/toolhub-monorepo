import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateTreeBenefits } from './calculation';
import { getBiomassKg } from './presets';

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
