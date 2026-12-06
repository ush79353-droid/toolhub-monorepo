import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateBoxFill, groundingAllowance } from './calculation';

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
