import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateFcr } from './calculation';

describe('fcr', () => {
  it('meat FCR = feed / gain', () => {
    const r = calculateFcr({
      totalFeedKg: 20,
      productType: 'meat',
      startingWeightKg: 10,
      finalWeightKg: 20,
    });
    assert.equal(r.fcr, 2);
    assert.equal(r.totalProductKg, 10);
  });

  it('feed cost and expected return', () => {
    const r = calculateFcr({
      totalFeedKg: 20,
      productType: 'meat',
      startingWeightKg: 10,
      finalWeightKg: 20,
      weightBoughtKg: 40,
      costPerKg: 2,
    });
    assert.equal(r.totalCostFeed, 80);
    assert.equal(r.expectedReturnKg, 20);
  });

  it('rejects non-positive gain', () => {
    assert.throws(() =>
      calculateFcr({
        totalFeedKg: 10,
        productType: 'meat',
        startingWeightKg: 5,
        finalWeightKg: 5,
      }),
    );
  });
});
