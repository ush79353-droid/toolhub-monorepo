import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  bendAllowance,
  calculateKFactor,
  kFromBendAllowance,
} from './calculation';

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
