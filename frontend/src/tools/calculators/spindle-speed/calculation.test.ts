import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateSpindleSpeed,
  spindleRpmFromSpeed,
} from './calculation';
import { validateSpindleSpeedInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('spindle-speed', () => {
  it('computes N_s = 1000*V/(pi*D)', () => {
    const rpm = spindleRpmFromSpeed(100, 10);
    const expected = (1000 * 100) / (Math.PI * 10);
    assert.ok(Math.abs(rpm - expected) < 1e-9);

    const r = calculateSpindleSpeed({
      diameterMm: 10,
      cuttingSpeedMPerMin: 100,
      teeth: 4,
      feedPerToothMm: 0.1,
      spindleRpm: null,
      feedRateMPerMin: null,
    });
    assert.ok(Math.abs(r.spindleRpm - Math.round(expected * 1e4) / 1e4) < 1e-9);
    const frExpected = (expected * 4 * 0.1) / 1000;
    assert.ok(
      Math.abs(r.feedRateMPerMin - Math.round(frExpected * 1e6) / 1e6) < 1e-9,
    );
  });

  it('fills linked fields from partial input', () => {
    const ok = validateSpindleSpeedInput({
      ...createDefaultInput(),
      diameterMm: '10',
      cuttingSpeedMPerMin: '100',
      teeth: '4',
      feedPerToothMm: '0.1',
    });
    assert.equal(ok.isValid, true);
    assert.ok(ok.result);
    assert.ok(Number(ok.derived.spindleRpm) > 300);
  });

  it('locks WORKED_EXAMPLE', () => {
    const r = calculateSpindleSpeed({ ...WORKED_EXAMPLE.inputs });
    assert.ok(
      Math.abs(r.spindleRpm - WORKED_EXAMPLE.outputs.spindleRpm) < 1e-6,
    );
    assert.ok(
      Math.abs(r.feedRateMPerMin - WORKED_EXAMPLE.outputs.feedRateMPerMin) <
        1e-6,
    );
  });
});
