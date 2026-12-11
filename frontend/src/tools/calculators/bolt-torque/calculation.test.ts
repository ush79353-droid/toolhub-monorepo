import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { torqueFromForce, forceFromTorque } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('Bolt torque', () => {
  it('Omni imperial example → 187.5 lbf·ft', () => {
    // K=0.2, F=25000 lb, d=1/16 ft, l=40%
    const T = torqueFromForce({
      k: 0.2,
      forceN: 25000,
      diameterM: 1 / 16,
      lubePercent: 40,
    });
    assert.equal(T, 187.5);
  });

  it('round-trips force from torque', () => {
    const T = torqueFromForce({
      k: 0.2,
      forceN: 10000,
      diameterM: 0.01,
      lubePercent: 0,
    });
    const F = forceFromTorque({
      k: 0.2,
      torqueNm: T,
      diameterM: 0.01,
      lubePercent: 0,
    });
    assert.ok(Math.abs(F - 10000) < 1e-9);
  });
});

{
  const worked = torqueFromForce(WORKED_EXAMPLE.inputs);
  assert.ok(Math.abs(worked - WORKED_EXAMPLE.outputs.torque) < 1e-6);
  assert.equal(worked, WORKED_EXAMPLE.outputs.torque);
}

console.log('bolt-torque calculation.test.ts: ok');
