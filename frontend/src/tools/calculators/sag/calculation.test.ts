import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateSag,
  diameterFromRSag,
  radiusFromDSag,
  sagFromRD,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example.ts';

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

{
  const r = calculateSag({
    radiusM: WORKED_EXAMPLE.inputs.radiusM,
    diameterM: WORKED_EXAMPLE.inputs.diameterM,
    sagM: WORKED_EXAMPLE.inputs.sagM,
  });
  assert.equal(r.radiusM, WORKED_EXAMPLE.outputs.radiusM);
  assert.equal(r.diameterM, WORKED_EXAMPLE.outputs.diameterM);
  assert.ok(Math.abs(r.sagM - WORKED_EXAMPLE.outputs.sagM) < 1e-6);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
