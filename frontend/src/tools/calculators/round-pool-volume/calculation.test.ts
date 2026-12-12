import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateRoundPoolVolume } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('round-pool-volume', () => {
  it('Omni FAQ: 24 ft round × 4 ft → ~13540 US gal', () => {
    const r = calculateRoundPoolVolume({
      poolType: 'aboveGround',
      shape: 'round',
      diameterM: 24 * 0.3048,
      depthM: 4 * 0.3048,
    });
    const gal = r.volumeL / 3.785411784;
    assert.ok(Math.abs(gal - 13540) < 30);
  });

  it('oval uses πLW/4 × depth', () => {
    const r = calculateRoundPoolVolume({
      poolType: 'aboveGround',
      shape: 'oval',
      diameterM: 10,
      widthM: 4,
      depthM: 1,
    });
    const expected = ((Math.PI * 10 * 4) / 4) * 1 * 1000;
    assert.ok(Math.abs(r.volumeL - expected) < 1e-3);
  });

  it('in-ground averages two depths', () => {
    const r = calculateRoundPoolVolume({
      poolType: 'inGround',
      shape: 'round',
      diameterM: 2,
      depth1M: 1,
      depth2M: 3,
    });
    const expected = ((Math.PI * 4) / 4) * 2 * 1000;
    assert.ok(Math.abs(r.volumeL - expected) < 1e-3);
  });
});

{
  const r = calculateRoundPoolVolume(WORKED_EXAMPLE.inputs);
  assert.equal(r.poolType, WORKED_EXAMPLE.outputs.poolType);
  assert.equal(r.shape, WORKED_EXAMPLE.outputs.shape);
  assert.ok(Math.abs(r.volumeL - WORKED_EXAMPLE.outputs.volumeL) < 1e-6);
  assert.equal(r.waterCost, WORKED_EXAMPLE.outputs.waterCost);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
