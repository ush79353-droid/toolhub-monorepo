import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateBowlSegment } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

// WORKED_EXAMPLE lock
{
  const r = calculateBowlSegment({ ...WORKED_EXAMPLE.inputs });
  assert.equal(r.segments, WORKED_EXAMPLE.outputs.segments);
  assert.equal(r.alphaDeg, WORKED_EXAMPLE.outputs.alphaDeg);
  assert.equal(r.interiorAngleDeg, WORKED_EXAMPLE.outputs.interiorAngleDeg);
  assert.ok(Math.abs(r.segmentThicknessCm - WORKED_EXAMPLE.outputs.segmentThicknessCm) < 1e-6);
  assert.ok(Math.abs(r.innerLengthCm - WORKED_EXAMPLE.outputs.innerLengthCm) < 1e-6);
  assert.ok(Math.abs(r.outerLengthCm - WORKED_EXAMPLE.outputs.outerLengthCm) < 1e-6);
  assert.equal(r.outerRadiusCm, WORKED_EXAMPLE.outputs.outerRadiusCm);
  assert.equal(r.innerRadiusCm, WORKED_EXAMPLE.outputs.innerRadiusCm);
  assert.equal(r.outerDiameterCm, WORKED_EXAMPLE.outputs.outerDiameterCm);
  assert.equal(r.innerDiameterCm, WORKED_EXAMPLE.outputs.innerDiameterCm);
  assert.ok(Math.abs(r.outerCircumferenceCm - WORKED_EXAMPLE.outputs.outerCircumferenceCm) < 1e-6);
  assert.ok(Math.abs(r.innerCircumferenceCm - WORKED_EXAMPLE.outputs.innerCircumferenceCm) < 1e-6);
}
