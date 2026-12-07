import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  AVERAGE_GESTATION_DAYS,
  calculateCatPregnancy,
  formatUsDate,
} from './calculation';

describe('cat-pregnancy', () => {
  it('mating 2024-01-01 → due 2024-03-04 (+63)', () => {
    const r = calculateCatPregnancy('2024-01-01');
    assert.equal(r.dueDateIso, '2024-03-04');
    assert.equal(r.earliestIso, '2024-02-28');
    assert.equal(r.latestIso, '2024-03-12');
    assert.equal(AVERAGE_GESTATION_DAYS, 63);
  });

  it('formats US date labels', () => {
    assert.equal(formatUsDate('2024-03-04'), '03/04/2024');
  });

  it('rejects invalid date', () => {
    assert.throws(() => calculateCatPregnancy('2024-02-30'));
  });
});
