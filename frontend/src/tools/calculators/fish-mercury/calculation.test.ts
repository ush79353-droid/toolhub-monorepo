import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateFishMercury } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

{
  const r = calculateFishMercury(WORKED_EXAMPLE.inputs);
  assert.equal(r.fishName, WORKED_EXAMPLE.outputs.fishName);
  assert.ok(Math.abs(r.mercuryPpm - WORKED_EXAMPLE.outputs.mercuryPpm) < 1e-6);
  assert.ok(Math.abs(r.mercuryPerServingUg - WORKED_EXAMPLE.outputs.mercuryPerServingUg) < 1e-6);
  assert.equal(r.weeklySafeLimitUg, WORKED_EXAMPLE.outputs.weeklySafeLimitUg);
  assert.ok(Math.abs(r.percentOfWeeklyLimit - WORKED_EXAMPLE.outputs.percentOfWeeklyLimit) < 1e-6);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
