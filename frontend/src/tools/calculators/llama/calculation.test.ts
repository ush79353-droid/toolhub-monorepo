import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateLlama } from './calculation';

describe('llama gestation', () => {
  it('mating + 342 → due; window 332–352', () => {
    const r = calculateLlama({
      matingDate: '2026-01-01',
      dueDate: '',
      lastEdited: 'matingDate',
      todayIso: '2026-01-01',
    });
    assert.equal(r.dueDateIso, '2026-12-09');
    assert.equal(r.earliestIso, '2026-11-29');
    assert.equal(r.latestIso, '2026-12-19');
    assert.equal(r.pregnancyDay, 0);
    assert.equal(r.daysUntilDue, 342);
  });

  it('due − 342 → mating', () => {
    const r = calculateLlama({
      matingDate: '',
      dueDate: '2026-12-09',
      lastEdited: 'dueDate',
      todayIso: '2026-12-09',
    });
    assert.equal(r.matingDateIso, '2026-01-01');
    assert.equal(r.daysUntilDue, 0);
  });
});
