import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateCarryingCapacity } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateCarryingCapacity', () => {
  it('N=100, r=0.5, Cp=25 → K=200', () => {
    // Cp = rN(1-N/K) = 0.5*100*(1-100/200)=50*0.5=25
    const r = calculateCarryingCapacity({
      individualsN: '100',
      changeCp: '25',
      rateR: '0.5',
    });
    assert.equal(r.carryingCapacityK, 200);
  });

  it('rejects Cp ≥ rN', () => {
    assert.throws(
      () =>
        calculateCarryingCapacity({
          individualsN: '100',
          changeCp: '50',
          rateR: '0.5',
        }),
      /non-positive/i,
    );
  });

  it('worked example lock', () => {
    const r = calculateCarryingCapacity({ ...WORKED_EXAMPLE.inputs });
    assert.equal(r.carryingCapacityK, WORKED_EXAMPLE.outputs.carryingCapacityK);
    assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
