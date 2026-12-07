import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateBowlSegment } from './calculation';

describe('bowl-segment', () => {
  it('Omni FAQ: 9 segments → α = 20°', () => {
    const r = calculateBowlSegment({
      segments: 9,
      outerRadiusCm: 12,
      outerFudgeCm: 0,
      ringThicknessCm: 1,
      innerFudgeCm: 0,
    });
    assert.equal(r.alphaDeg, 20);
  });

  it('Omni FAQ: Ro=5 Tr=0.5 n=8 → Ts≈0.843', () => {
    const r = calculateBowlSegment({
      segments: 8,
      outerRadiusCm: 5,
      outerFudgeCm: 0,
      ringThicknessCm: 0.5,
      innerFudgeCm: 0,
    });
    assert.ok(Math.abs(r.innerRadiusCm - 4.5) < 1e-9);
    assert.ok(Math.abs(r.segmentThicknessCm - 0.843) < 0.001);
  });

  it('rejects fewer than 3 segments', () => {
    assert.throws(() =>
      calculateBowlSegment({
        segments: 2,
        outerRadiusCm: 10,
        outerFudgeCm: 0,
        ringThicknessCm: 1,
        innerFudgeCm: 0,
      }),
    );
  });
});
