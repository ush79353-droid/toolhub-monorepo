import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateSag,
  diameterFromRSag,
  radiusFromDSag,
  sagFromRD,
} from './calculation';

describe('sag', () => {
  it('matches Omni R=10 D=13 → sag ≈ 2.4007', () => {
    const sag = sagFromRD(10, 13);
    assert.ok(Math.abs(sag - 2.4007) < 0.001);
    const r = calculateSag({ radiusM: 10, diameterM: 13, sagM: null });
    assert.ok(Math.abs(r.sagM - 2.4007) < 0.001);
  });

  it('inverts diameter and radius', () => {
    const sag = sagFromRD(10, 13);
    const D = diameterFromRSag(10, sag);
    assert.ok(Math.abs(D - 13) < 1e-6);
    const R = radiusFromDSag(13, sag);
    assert.ok(Math.abs(R - 10) < 1e-6);
  });

  it('rejects D > 2R', () => {
    assert.throws(() => sagFromRD(5, 11));
  });
});
