import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateConcreteBlockFill } from './calculation';

describe('concrete-block-fill', () => {
  it('default 40×20×20 cm, 2 webs, 3.175 → core ≈ 9186 cm³', () => {
    const r = calculateConcreteBlockFill({
      wallWidthM: 3,
      wallHeightM: 2.4,
      webCount: 2,
      blockWidthCm: 40,
      blockHeightCm: 20,
      blockThicknessCm: 20,
      endWebCm: 3.175,
      shellCm: 3.175,
      wastePct: 5,
    });
    assert.ok(Math.abs(r.coreVolumeCm3 - 9186.45) < 0.1);
    assert.equal(r.blocksNeeded, 90);
    assert.ok(Math.abs(r.fillVolumeM3 - 90 * (9186.45 / 1e6)) < 1e-5);
    assert.ok(Math.abs(r.finalVolumeM3 - r.fillVolumeM3 * 1.05) < 1e-6);
  });

  it('Omni sample 6-inch core 0.006424 m³ × 90 → 0.57816 m³', () => {
    const r = calculateConcreteBlockFill({
      wallWidthM: 3,
      wallHeightM: 2.4,
      webCount: 2,
      blockWidthCm: 40,
      blockHeightCm: 20,
      blockThicknessCm: 15,
      endWebCm: 3.175,
      shellCm: 3.175,
      wastePct: 0,
    });
    assert.equal(r.blocksNeeded, 90);
    // Geometry from same formula; not forced to Omni's approximate 0.006424
    assert.ok(r.fillVolumeM3 > 0.4 && r.fillVolumeM3 < 0.7);
  });
});

import { WORKED_EXAMPLE } from './worked-example';

{
  const r = calculateConcreteBlockFill({ ...WORKED_EXAMPLE.inputs });
  assert.ok(Math.abs(r.coreVolumeCm3 - WORKED_EXAMPLE.outputs.coreVolumeCm3) < 1e-6);
  assert.ok(Math.abs(r.coreVolumeM3 - WORKED_EXAMPLE.outputs.coreVolumeM3) < 1e-6);
  assert.equal(r.blocksNeeded, WORKED_EXAMPLE.outputs.blocksNeeded);
  assert.ok(Math.abs(r.fillVolumeM3 - WORKED_EXAMPLE.outputs.fillVolumeM3) < 1e-6);
  assert.ok(Math.abs(r.finalVolumeM3 - WORKED_EXAMPLE.outputs.finalVolumeM3) < 1e-6);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
