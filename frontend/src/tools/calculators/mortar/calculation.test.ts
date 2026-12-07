import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateMortar } from './calculation';

describe('mortar', () => {
  it('Omni FAQ 5000 bricks / yield 24 → 209 bags', () => {
    const r = calculateMortar({
      unit: 'bricks',
      count: 5000,
      yieldPerBag: 24,
      bagWeightKg: 36.2874,
    });
    assert.equal(r.bags, 209);
    assert.ok(Math.abs(r.totalWeightKg! - 209 * 36.2874) < 1e-6);
  });

  it('default brick yield 40', () => {
    const r = calculateMortar({
      unit: 'bricks',
      count: 40,
      yieldPerBag: 40,
    });
    assert.equal(r.bags, 1);
    assert.equal(r.totalWeightKg, null);
  });

  it('rejects zero yield', () => {
    assert.throws(() =>
      calculateMortar({ unit: 'blocks', count: 10, yieldPerBag: 0 }),
    );
  });
});
