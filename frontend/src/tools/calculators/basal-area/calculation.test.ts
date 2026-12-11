import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  CM2_TO_M2_FACTOR,
  basalAreaM2FromDbhCm,
  calculateBasalArea,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('basal-area', () => {
  it('DBH 40 cm → BA = π*(0.2)² ≈ 0.1256637 m²', () => {
    const ba = basalAreaM2FromDbhCm(40);
    assert.ok(Math.abs(ba - Math.PI * 0.2 * 0.2) < 1e-12);
    assert.ok(Math.abs(ba - CM2_TO_M2_FACTOR * 1600) < 1e-12);
  });

  it('Omni factor 0.00007854 × DBH² matches π/40000 within 1e-8', () => {
    assert.ok(Math.abs(CM2_TO_M2_FACTOR - 0.00007854) < 1e-8);
  });

  it('5 trees × DBH 40 cm → 5× single BA', () => {
    const r = calculateBasalArea({ dbhCm: 40, treeCount: 5 });
    assert.ok(Math.abs(r.totalM2 - 5 * r.perTreeM2) < 1e-6);
  });
});

{
  const example = calculateBasalArea({
    dbhCm: WORKED_EXAMPLE.inputs.dbhCm,
    treeCount: WORKED_EXAMPLE.inputs.treeCount,
  });
  assert.ok(Math.abs(example.perTreeM2 - WORKED_EXAMPLE.outputs.perTreeM2) < 1e-6);
  assert.ok(Math.abs(example.totalM2 - WORKED_EXAMPLE.outputs.totalM2) < 1e-6);
  assert.equal(example.treeCount, WORKED_EXAMPLE.outputs.treeCount);
}
