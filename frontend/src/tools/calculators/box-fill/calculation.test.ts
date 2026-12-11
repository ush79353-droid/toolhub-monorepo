import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateBoxFill, groundingAllowance } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('Box fill NEC 2020', () => {
  it('Omni example → 14.25 allowances / 32.0625 in³', () => {
    const result = calculateBoxFill({
      conductorCount: 8,
      largestConductorAwg: '12',
      internalClamps: true,
      supportFittings: false,
      deviceCount: 2,
      groundingCount: 5,
      largestGroundAwg: '12',
    });
    assert.equal(result.totalAllowance, 14.25);
    assert.equal(result.volumeIn3, 32.0625);
  });

  it('grounding allowance grouping', () => {
    assert.equal(groundingAllowance(0), 0);
    assert.equal(groundingAllowance(4), 1);
    assert.equal(groundingAllowance(5), 1.25);
    assert.equal(groundingAllowance(8), 2);
  });
});

// WORKED_EXAMPLE lock
{
  const r = calculateBoxFill({ ...WORKED_EXAMPLE.inputs });
  assert.equal(r.allowanceConductors, WORKED_EXAMPLE.outputs.allowanceConductors);
  assert.equal(r.allowanceClamps, WORKED_EXAMPLE.outputs.allowanceClamps);
  assert.equal(r.allowanceSupports, WORKED_EXAMPLE.outputs.allowanceSupports);
  assert.equal(r.allowanceDevices, WORKED_EXAMPLE.outputs.allowanceDevices);
  assert.ok(Math.abs(r.allowanceGrounds - WORKED_EXAMPLE.outputs.allowanceGrounds) < 1e-6);
  assert.equal(r.totalAllowance, WORKED_EXAMPLE.outputs.totalAllowance);
  assert.equal(r.volumeMm3, WORKED_EXAMPLE.outputs.volumeMm3);
  assert.equal(r.volumeIn3, WORKED_EXAMPLE.outputs.volumeIn3);
}
