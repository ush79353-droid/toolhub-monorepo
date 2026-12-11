import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateHoleVolume,
  circularHoleVolumeM3,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('hole volume', () => {
  it('Omni FAQ circular 10 cm × 50 cm → 0.015708 m³', () => {
    const v = circularHoleVolumeM3(50, 10);
    assert.ok(Math.abs(v - 0.015708) < 1e-6);
    const r = calculateHoleVolume({
      circDepthCm: 50,
      circRadiusCm: 10,
      postShape: 'circular',
      wastePct: 7,
      postCount: 2,
    });
    assert.ok(Math.abs(r.circVolumeM3! - 0.015708) < 1e-6);
    assert.ok(Math.abs(r.concreteVolumeM3! - 0.033615) < 1e-6);
  });

  it('rectangular 100×50×20 cm → 0.1 m³', () => {
    const r = calculateHoleVolume({
      rectDepthCm: 20,
      rectLengthCm: 100,
      rectWidthCm: 50,
      postShape: 'rectangular',
      wastePct: 0,
      postCount: 1,
    });
    assert.equal(r.rectVolumeM3, 0.1);
    assert.equal(r.concreteVolumeM3, 0.1);
  });

  it('rejects negative waste', () => {
    assert.throws(() =>
      calculateHoleVolume({
        circDepthCm: 10,
        circRadiusCm: 5,
        postShape: 'circular',
        wastePct: -1,
      }),
    );
  });
});

const worked = calculateHoleVolume({ ...WORKED_EXAMPLE.inputs });
assert.ok(Math.abs(worked.circVolumeM3! - WORKED_EXAMPLE.outputs.circVolumeM3) < 1e-6);
assert.ok(Math.abs(worked.concreteVolumeM3! - WORKED_EXAMPLE.outputs.concreteVolumeM3) < 1e-6);
assert.equal(worked.interpretation, WORKED_EXAMPLE.outputs.interpretation);
console.log('hole-volume/calculation.test.ts: ok');
