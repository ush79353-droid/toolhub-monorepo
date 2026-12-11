import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateConcreteColumn } from './calculation';

describe('concrete-column', () => {
  it('round 30 cm × 3 m → V≈0.212057 m³', () => {
    const r = calculateConcreteColumn({
      shape: 'round',
      diameterM: 0.3,
      heightM: 3,
      quantity: 1,
      supplyMode: 'premix',
      densityKgM3: 2400,
      bagSizeKg: 25,
      wastePct: 5,
      mixId: '1:2:4',
    });
    const expected = Math.PI * 0.15 * 0.15 * 3;
    assert.equal(r.volumeM3, Math.round(expected * 1e6) / 1e6);
    assert.equal(r.volumeWithWasteM3, Math.round(expected * 1.05 * 1e6) / 1e6);
    // 0.212057×1.05×2400 / 25 ≈ 21.4 → 22 bags
    assert.equal(r.bagsNeeded, 22);
  });

  it('site mix 1:2:4 on 1.5 m³ with 0% waste', () => {
    const r = calculateConcreteColumn({
      shape: 'square',
      squareSideM: 1,
      heightM: 1.5,
      quantity: 1,
      supplyMode: 'site_mix',
      densityKgM3: 2400,
      bagSizeKg: 25,
      wastePct: 0,
      mixId: '1:2:4',
    });
    assert.equal(r.volumeM3, 1.5);
    assert.equal(r.cementVolumeM3, Math.round((1.5 / 7) * 1e6) / 1e6);
    assert.equal(r.sandVolumeM3, Math.round(((2 * 1.5) / 7) * 1e6) / 1e6);
    assert.equal(r.gravelVolumeM3, Math.round(((4 * 1.5) / 7) * 1e6) / 1e6);
  });
});

import { WORKED_EXAMPLE } from './worked-example';

{
  const r = calculateConcreteColumn({ ...WORKED_EXAMPLE.inputs });
  assert.ok(Math.abs(r.volumeM3 - WORKED_EXAMPLE.outputs.volumeM3) < 1e-6);
  assert.ok(
    Math.abs(r.volumeWithWasteM3 - WORKED_EXAMPLE.outputs.volumeWithWasteM3) < 1e-6,
  );
  assert.ok(Math.abs(r.weightKg - WORKED_EXAMPLE.outputs.weightKg) < 1e-6);
  assert.equal(r.bagsNeeded, WORKED_EXAMPLE.outputs.bagsNeeded);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
