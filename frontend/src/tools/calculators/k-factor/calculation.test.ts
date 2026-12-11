import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  bendAllowance,
  calculateKFactor,
  kFromBendAllowance,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('K-factor', () => {
  it('round-trips BA and K', () => {
    const T = 2;
    const Ri = 2;
    const theta = 90;
    const K = 0.33;
    const BA = bendAllowance(T, Ri, theta, K);
    const K2 = kFromBendAllowance(T, Ri, theta, BA);
    assert.ok(Math.abs(K2 - K) < 1e-9);
  });

  it('solves BA and t from T, Ri, θ, K', () => {
    const r = calculateKFactor({
      thicknessMm: 2,
      insideRadiusMm: 2,
      bendAngleDeg: 90,
      bendAllowanceMm: null,
      kFactor: 0.5,
      neutralAxisMm: null,
    });
    assert.equal(r.neutralAxisMm, 1);
    assert.ok(Math.abs(r.bendAllowanceMm - (Math.PI / 2) * (2 + 1)) < 1e-6);
  });
});

const worked = calculateKFactor({
  thicknessMm: WORKED_EXAMPLE.inputs.thicknessMm,
  insideRadiusMm: WORKED_EXAMPLE.inputs.insideRadiusMm,
  bendAngleDeg: WORKED_EXAMPLE.inputs.bendAngleDeg,
  bendAllowanceMm: WORKED_EXAMPLE.inputs.bendAllowanceMm,
  kFactor: WORKED_EXAMPLE.inputs.kFactor,
  neutralAxisMm: WORKED_EXAMPLE.inputs.neutralAxisMm,
});
assert.equal(worked.thicknessMm, WORKED_EXAMPLE.outputs.thicknessMm);
assert.equal(worked.insideRadiusMm, WORKED_EXAMPLE.outputs.insideRadiusMm);
assert.equal(worked.bendAngleDeg, WORKED_EXAMPLE.outputs.bendAngleDeg);
assert.ok(Math.abs(worked.bendAllowanceMm - WORKED_EXAMPLE.outputs.bendAllowanceMm) < 1e-6);
assert.ok(Math.abs(worked.kFactor - WORKED_EXAMPLE.outputs.kFactor) < 1e-6);
assert.equal(worked.neutralAxisMm, WORKED_EXAMPLE.outputs.neutralAxisMm);
assert.equal(worked.interpretation, WORKED_EXAMPLE.outputs.interpretation);

console.log('k-factor/calculation.test.ts: ok');
