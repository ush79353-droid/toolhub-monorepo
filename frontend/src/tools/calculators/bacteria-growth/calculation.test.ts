import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateBacteriaGrowth } from './calculation';

describe('bacteria-growth', () => {
  it('N0=100, Nt=200, t=5 h → r=ln(2)/5, Td=5', () => {
    const r = calculateBacteriaGrowth({
      n0: 100,
      nt: 200,
      timeHours: 5,
    });
    assert.ok(Math.abs(r.growthRate - Math.LN2 / 5) < 1e-9);
    assert.ok(r.doublingHours != null);
    assert.ok(Math.abs(r.doublingHours! - 5) < 1e-6);
  });

  it('N0=100, r=ln(2)/2, t=10 → Nt=3200, Td=2', () => {
    const rate = Math.LN2 / 2;
    const r = calculateBacteriaGrowth({
      n0: 100,
      growthRate: rate,
      timeHours: 10,
    });
    assert.ok(Math.abs(r.nt - 3200) < 1e-4);
    assert.ok(r.doublingHours != null);
    assert.ok(Math.abs(r.doublingHours! - 2) < 1e-6);
  });

  it('negative growth → null doubling time', () => {
    const r = calculateBacteriaGrowth({
      n0: 1000,
      nt: 250,
      timeHours: 4,
    });
    assert.ok(r.growthRate < 0);
    assert.equal(r.doublingHours, null);
  });
});
