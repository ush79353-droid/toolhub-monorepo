import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  BULK_DENSITY_T_PER_M3,
  calculateCrushedStone,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('crushed-stone', () => {
  it('Omni 12×8 ft ×3 in @10% → ≈0.98 yd³ / 1.5 ton', () => {
    const lengthM = 12 * 0.3048;
    const widthM = 8 * 0.3048;
    const depthM = 3 * 0.0254;
    const r = calculateCrushedStone({
      shape: 'rectangular',
      lengthM,
      widthM,
      depthM,
      wastePct: 10,
    });
    const yd3 = r.volumeM3 / 0.764554857984;
    assert.ok(Math.abs(yd3 - 0.9778) < 0.01);
    const usTons = (r.weightT * 1000) / 907.18474;
    assert.ok(Math.abs(usTons - 1.5) < 0.05);
    assert.ok(BULK_DENSITY_T_PER_M3 > 1.7);
  });

  it('worked example matches engine', () => {
    const we = WORKED_EXAMPLE;
    const r = calculateCrushedStone({ ...we.inputs });
    assert.ok(Math.abs(r.volumeM3 - we.outputs.volumeM3) < 1e-6);
    assert.ok(Math.abs(r.weightT - we.outputs.weightT) < 1e-6);
    assert.equal(r.interpretation, we.outputs.interpretation);
  });
});
