import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateQpcrEfficiency } from './calculation';

describe('qpcr efficiency', () => {
  it('slope -3.32 ≈ 100% efficiency', () => {
    const r = calculateQpcrEfficiency({ slope: '-3.32' });
    assert.ok(Math.abs(r.amplificationFactor - 2) < 0.01);
    assert.ok(Math.abs(r.efficiencyPercent - 100) < 1);
  });

  it('rejects zero slope', () => {
    assert.throws(() => calculateQpcrEfficiency({ slope: '0' }));
  });
});
