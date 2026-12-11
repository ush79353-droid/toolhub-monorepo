import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  MM2_MS_TO_LPM,
  calculateLitersPerMinute,
  circleAreaMm2,
  flowFromVolumeTime,
  volumetricFromAreaVelocity,
} from './calculation';

describe('liters per minute', () => {
  it('Q = V/t → 20 L / 4 min = 5 L/min', () => {
    assert.equal(flowFromVolumeTime(20, 4), 5);
    const r = calculateLitersPerMinute({ volumeL: 20, timeMin: 4 });
    assert.equal(r.flowLpm, 5);
  });

  it('A×v conversion 1 mm²·m/s = 0.06 L/min', () => {
    assert.equal(MM2_MS_TO_LPM, 0.06);
    assert.equal(volumetricFromAreaVelocity(100, 2), 12);
  });

  it('circle diameter 3 in ≈ 76.2 mm area feeds volumetric path', () => {
    const dMm = 3 * 25.4;
    const area = circleAreaMm2(dMm);
    // Omni sample: 7.07 in² × 3 ft/s → 250.25 L/min
    // 7.07 in² = 7.07 * 645.16 ≈ 4561 mm²; 3 ft/s = 0.9144 m/s
    // 4561 * 0.9144 * 0.06 ≈ 250.2
    const q = volumetricFromAreaVelocity(7.07 * 645.16, 3 * 0.3048);
    assert.ok(Math.abs(q - 250.25) < 0.5);
    assert.ok(area > 4500 && area < 4600);
  });

  it('rejects zero time', () => {
    assert.throws(() => flowFromVolumeTime(10, 0));
  });

  it('locks WORKED_EXAMPLE to engine output', async () => {
    const { WORKED_EXAMPLE } = await import('./worked-example');
    const r = calculateLitersPerMinute({ ...WORKED_EXAMPLE.inputs });
    assert.equal(r.volumeL, WORKED_EXAMPLE.outputs.volumeL);
    assert.equal(r.timeMin, WORKED_EXAMPLE.outputs.timeMin);
    assert.equal(r.flowLpm, WORKED_EXAMPLE.outputs.flowLpm);
    assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
