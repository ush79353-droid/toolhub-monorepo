import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateGuineaPigPregnancy } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

{
  const example = calculateGuineaPigPregnancy({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.breedingDateIso, WORKED_EXAMPLE.outputs.breedingDateIso);
  assert.equal(example.dueDateIso, WORKED_EXAMPLE.outputs.dueDateIso);
  assert.equal(example.earliestIso, WORKED_EXAMPLE.outputs.earliestIso);
  assert.equal(example.latestIso, WORKED_EXAMPLE.outputs.latestIso);
  assert.equal(example.breedingDateLabel, WORKED_EXAMPLE.outputs.breedingDateLabel);
  assert.equal(example.dueDateLabel, WORKED_EXAMPLE.outputs.dueDateLabel);
  assert.equal(example.earliestLabel, WORKED_EXAMPLE.outputs.earliestLabel);
  assert.equal(example.latestLabel, WORKED_EXAMPLE.outputs.latestLabel);
  assert.equal(example.daysUntilDue, WORKED_EXAMPLE.outputs.daysUntilDue);
  assert.equal(example.pregnancyDay, WORKED_EXAMPLE.outputs.pregnancyDay);
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
