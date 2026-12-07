import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateRollingOffset } from './calculation';

describe('rolling-offset', () => {
  it('matches Omni 100×50 cm at 45°', () => {
    const r = calculateRollingOffset({
      rollCm: 100,
      setCm: 50,
      bendDeg: 45,
    });
    assert.ok(Math.abs(r.trueOffsetCm - 111.8034) < 0.01);
    assert.ok(Math.abs(r.travelCm - 158.1139) < 0.02);
    assert.ok(Math.abs(r.runCm - 111.8034) < 0.01);
  });

  it('rejects non-positive offsets', () => {
    assert.throws(() =>
      calculateRollingOffset({ rollCm: 0, setCm: 0, bendDeg: 45 }),
    );
  });
});
