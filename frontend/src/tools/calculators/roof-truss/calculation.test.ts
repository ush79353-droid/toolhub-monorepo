import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateRoofTruss } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('roof-truss', () => {
  it('Omni FAQ: 40 ft roof @ 24 in OC → 21 trusses', () => {
    const r = calculateRoofTruss({
      goal: 'trussCount',
      roofLengthM: 40 * 0.3048,
      spacingM: 2 * 0.3048,
      trussPrice: 100,
    });
    assert.equal(r.trussCount, 21);
    assert.equal(r.totalCost, 2100);
  });

  it('adds installation when enabled', () => {
    const r = calculateRoofTruss({
      goal: 'trussCount',
      roofLengthM: 12,
      spacingM: 0.6,
      includeInstall: true,
      trussPrice: 50,
      installRate: 100,
      installDuration: 8,
    });
    assert.equal(r.trussCount, Math.ceil(12 / 0.6 + 1 - 1e-12));
    assert.equal(r.installCost, 800);
    assert.equal(r.totalCost, (r.trussCount ?? 0) * 50 + 800);
  });

  it('3-4-5 rafter mode', () => {
    const r = calculateRoofTruss({
      goal: 'rafterLength',
      basis: 'rise',
      riseM: 3,
      runM: 4,
    });
    assert.equal(r.rafterLengthM, 5);
  });
});

{
  const r = calculateRoofTruss(WORKED_EXAMPLE.inputs);
  assert.equal(r.trussCount, WORKED_EXAMPLE.outputs.trussCount);
  assert.equal(r.materialCost, WORKED_EXAMPLE.outputs.materialCost);
  assert.equal(r.installCost, WORKED_EXAMPLE.outputs.installCost);
  assert.equal(r.totalCost, WORKED_EXAMPLE.outputs.totalCost);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
