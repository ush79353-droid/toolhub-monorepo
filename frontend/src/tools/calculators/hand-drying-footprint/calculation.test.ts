import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateHandDryingFootprint } from './calculation';
import { createDefaultInput } from './types';

describe('calculateHandDryingFootprint', () => {
  it('default office virgin paper: 110 towels/day, 27500/year', () => {
    const r = calculateHandDryingFootprint(createDefaultInput());
    // staff 20×3 + customers 50×1 = 110 dries; ×2 towels = 220/day
    assert.equal(r.towelsPerDay, 220);
    assert.equal(r.towelsPerYear, 55000);
    assert.equal(r.carbonKgPerYear, 401.5); // 7.3*55000/1000
    assert.equal(r.treesCutPerYear, 2.2);
  });

  it('pants system → 0 carbon', () => {
    const r = calculateHandDryingFootprint({
      ...createDefaultInput(),
      systemId: 'pants',
    });
    assert.equal(r.carbonKgPerYear, 0);
    assert.equal(r.towelsPerYear, null);
  });
});
