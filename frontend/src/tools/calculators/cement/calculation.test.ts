import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateCement } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('cement', () => {
  it('Omni sample wet 0.008 × 1.54 at 1:5:10 → cement 0.00077 m³', () => {
    const r = calculateCement({
      mixKind: 'concrete',
      wetVolumeM3: 0.008,
      dryRatio: 1.54,
      wastePct: 0,
      concreteMixId: '1:5:10',
      mortarMixId: '1:3',
      cementDensityKgM3: 1440,
      bagSizeKg: 50,
      waterCementRatio: 0.5,
    });
    assert.ok(Math.abs(r.dryVolumeM3 - 0.01232) < 1e-9);
    assert.ok(Math.abs(r.cementVolumeM3 - 0.00077) < 1e-9);
    assert.ok(Math.abs(r.sandVolumeM3! - 0.00385) < 1e-9);
    assert.ok(Math.abs(r.gravelVolumeM3! - 0.0077) < 1e-9);
  });

  it('default 1:1.5:3 with 10% waste on 1 m³ wet', () => {
    const r = calculateCement({
      mixKind: 'concrete',
      wetVolumeM3: 1,
      dryRatio: 1.54,
      wastePct: 10,
      concreteMixId: '1:1.5:3',
      mortarMixId: '1:3',
      cementDensityKgM3: 1440,
      bagSizeKg: 50,
      waterCementRatio: 0.5,
    });
    assert.ok(Math.abs(r.totalVolumeM3 - 1.54 * 1.1) < 1e-9);
    const parts = 1 + 1.5 + 3;
    assert.ok(
      Math.abs(r.cementVolumeM3 - (r.totalVolumeM3 * 1) / parts) < 1e-9,
    );
    assert.ok(r.bagsNeeded >= 1);
  });

  it('mortar has sand but no gravel', () => {
    const r = calculateCement({
      mixKind: 'mortar',
      wetVolumeM3: 1,
      dryRatio: 1.54,
      wastePct: 0,
      concreteMixId: '1:1.5:3',
      mortarMixId: '1:3',
      cementDensityKgM3: 1440,
      bagSizeKg: 50,
      waterCementRatio: 0.5,
    });
    assert.ok(r.sandVolumeM3 !== null);
    assert.equal(r.gravelVolumeM3, null);
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const r = calculateCement({ ...WORKED_EXAMPLE.inputs });
    assert.ok(Math.abs(r.dryVolumeM3 - WORKED_EXAMPLE.outputs.dryVolumeM3) < 1e-6);
    assert.ok(Math.abs(r.totalVolumeM3 - WORKED_EXAMPLE.outputs.totalVolumeM3) < 1e-6);
    assert.ok(
      Math.abs(r.cementVolumeM3 - WORKED_EXAMPLE.outputs.cementVolumeM3) < 1e-6,
    );
    assert.ok(
      Math.abs(r.cementWeightKg - WORKED_EXAMPLE.outputs.cementWeightKg) < 1e-6,
    );
    assert.equal(r.bagsNeeded, WORKED_EXAMPLE.outputs.bagsNeeded);
    assert.ok(r.sandVolumeM3 != null);
    assert.ok(
      Math.abs(r.sandVolumeM3! - WORKED_EXAMPLE.outputs.sandVolumeM3) < 1e-6,
    );
    assert.ok(r.gravelVolumeM3 != null);
    assert.ok(
      Math.abs(r.gravelVolumeM3! - WORKED_EXAMPLE.outputs.gravelVolumeM3) < 1e-6,
    );
    assert.ok(
      Math.abs(r.waterWeightKg - WORKED_EXAMPLE.outputs.waterWeightKg) < 1e-6,
    );
    assert.equal(r.mixLabel, WORKED_EXAMPLE.outputs.mixLabel);
  });
});
