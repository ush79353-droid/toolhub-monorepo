import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDogMetacam,
  getTablets1mg,
  getTablets25mg,
} from './calculation';

describe('dog-metacam', () => {
  it('15 kg solution 0.5 mg/mL → 3 mg / 6 mL day1; 1.5 mg / 3 mL maintain', () => {
    const r = calculateDogMetacam({
      weightKg: 15,
      form: 'solution',
      solutionStrength: 0.5,
    });
    assert.equal(r.kind, 'solution');
    if (r.kind !== 'solution') return;
    assert.equal(r.firstDayMg, 3);
    assert.equal(r.maintenanceMg, 1.5);
    assert.equal(r.firstDayMl, 6);
    assert.equal(r.maintenanceMl, 3);
  });

  it('tablet chart bands match Omni', () => {
    assert.equal(getTablets1mg(5), 0.5);
    assert.equal(getTablets1mg(12), 1.5);
    assert.equal(getTablets1mg(18), 2);
    assert.equal(getTablets25mg(22), 1);
    assert.equal(getTablets25mg(30), 1.5);
    assert.equal(getTablets25mg(40), 2);
  });

  it('12 kg tablets: day1 = 2× maintain 1 mg tablets', () => {
    const r = calculateDogMetacam({
      weightKg: 12,
      form: 'tablets',
      solutionStrength: 0.5,
    });
    assert.equal(r.kind, 'tablets');
    if (r.kind !== 'tablets') return;
    assert.equal(r.maintainTablets1mg, 1.5);
    assert.equal(r.firstDayTablets1mg, 3);
    assert.equal(r.use1mgBand, true);
  });
});
