import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateGuineaPigPregnancy } from './calculation';

describe('guinea-pig-pregnancy', () => {
  it('breeding + 65 days → due; window 59–72', () => {
    const r = calculateGuineaPigPregnancy({
      breedingDate: '2026-01-01',
      dueDate: '',
      lastEdited: 'breedingDate',
      todayIso: '2026-01-10',
    });
    assert.equal(r.dueDateIso, '2026-03-07');
    assert.equal(r.earliestIso, '2026-03-01');
    assert.equal(r.latestIso, '2026-03-14');
    assert.equal(r.pregnancyDay, 9);
    assert.equal(r.daysUntilDue, 56);
  });

  it('due − 65 → breeding', () => {
    const r = calculateGuineaPigPregnancy({
      breedingDate: '',
      dueDate: '2026-03-07',
      lastEdited: 'dueDate',
      todayIso: '2026-03-07',
    });
    assert.equal(r.breedingDateIso, '2026-01-01');
    assert.equal(r.daysUntilDue, 0);
  });
});
