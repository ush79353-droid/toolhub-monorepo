import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateBoltCircle } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('bolt-circle', () => {
  it('Omni sample n=5 R=50 A=0 → (50,0) then ≈(15.4508,47.5528)', () => {
    const r = calculateBoltCircle({
      holeCount: 5,
      firstAngleDeg: 0,
      offsetXMm: 0,
      offsetYMm: 0,
      radiusMm: 50,
    });
    assert.equal(r.holes.length, 5);
    assert.ok(Math.abs(r.holes[0]!.xMm - 50) < 1e-6);
    assert.ok(Math.abs(r.holes[0]!.yMm - 0) < 1e-6);
    assert.ok(Math.abs(r.holes[1]!.angleDeg - 72) < 1e-6);
    assert.ok(Math.abs(r.holes[1]!.xMm - 15.45084972) < 1e-4);
    assert.ok(Math.abs(r.holes[1]!.yMm - 47.55282581) < 1e-4);
  });

  it('applies center offset', () => {
    const r = calculateBoltCircle({
      holeCount: 4,
      firstAngleDeg: 0,
      offsetXMm: 10,
      offsetYMm: -5,
      radiusMm: 0,
    });
    assert.equal(r.holes[0]!.xMm, 10);
    assert.equal(r.holes[0]!.yMm, -5);
  });

  it('rejects non-integer hole count', () => {
    assert.throws(() =>
      calculateBoltCircle({
        holeCount: 3.5,
        firstAngleDeg: 0,
        offsetXMm: 0,
        offsetYMm: 0,
        radiusMm: 10,
      }),
    );
  });
});

{
  const worked = calculateBoltCircle(WORKED_EXAMPLE.inputs);
  assert.ok(
    Math.abs(worked.holes[0]!.angleDeg - WORKED_EXAMPLE.outputs.hole1.angleDeg) <
      1e-6,
  );
  assert.ok(
    Math.abs(worked.holes[0]!.xMm - WORKED_EXAMPLE.outputs.hole1.xMm) < 1e-6,
  );
  assert.ok(
    Math.abs(worked.holes[0]!.yMm - WORKED_EXAMPLE.outputs.hole1.yMm) < 1e-6,
  );
  assert.ok(
    Math.abs(worked.holes[1]!.angleDeg - WORKED_EXAMPLE.outputs.hole2.angleDeg) <
      1e-6,
  );
  assert.ok(
    Math.abs(worked.holes[1]!.xMm - WORKED_EXAMPLE.outputs.hole2.xMm) < 1e-6,
  );
  assert.ok(
    Math.abs(worked.holes[1]!.yMm - WORKED_EXAMPLE.outputs.hole2.yMm) < 1e-6,
  );
}

console.log('bolt-circle calculation.test.ts: ok');
