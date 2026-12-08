import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateFishMercury } from './calculation';

describe('calculateFishMercury', () => {
  it('salmon 0.048 ppm × 85 g @ 70 kg → 4.08 µg and ~8.3% of weekly limit', () => {
    const r = calculateFishMercury({
      fishId: 'salmon',
      mercuryPpm: '0.048',
      servingG: '85',
      weightKg: '70',
    });
    assert.equal(r.mercuryPerServingUg, 4.08);
    assert.equal(r.weeklySafeLimitUg, 49);
    assert.equal(r.percentOfWeeklyLimit, 8.3);
  });

  it('rejects missing mercury ppm', () => {
    assert.throws(() =>
      calculateFishMercury({
        fishId: '',
        mercuryPpm: '',
        servingG: '85',
        weightKg: '70',
      }),
    );
  });
});
