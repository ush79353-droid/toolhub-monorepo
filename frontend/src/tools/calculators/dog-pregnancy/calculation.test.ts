import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDogPregnancy } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('dog-pregnancy', () => {
  it('mating 2026-01-01 → due 2026-03-05', () => {
    const r = calculateDogPregnancy({
      matingDate: '2026-01-01',
      dueDate: '',
      lastEdited: 'matingDate',
      todayIso: '2026-01-01',
    });
    assert.equal(r.dueDateIso, '2026-03-05');
    assert.equal(r.daysUntilDue, 63);
  });

  it('due date reverses to mating − 63', () => {
    const r = calculateDogPregnancy({
      matingDate: '',
      dueDate: '2026-03-05',
      lastEdited: 'dueDate',
      todayIso: '2026-03-05',
    });
    assert.equal(r.matingDateIso, '2026-01-01');
    assert.equal(r.daysUntilDue, 0);
  });

  it('rejects invalid mating date', () => {
    assert.throws(() =>
      calculateDogPregnancy({
        matingDate: '2026-13-40',
        dueDate: '',
        lastEdited: 'matingDate',
      }),
    );
  });
});

const example = calculateDogPregnancy(WORKED_EXAMPLE.inputs);
assert.equal(example.matingDateIso, WORKED_EXAMPLE.outputs.matingDateIso);
assert.equal(example.dueDateIso, WORKED_EXAMPLE.outputs.dueDateIso);
assert.equal(example.matingDateLabel, WORKED_EXAMPLE.outputs.matingDateLabel);
assert.equal(example.dueDateLabel, WORKED_EXAMPLE.outputs.dueDateLabel);
assert.equal(example.daysUntilDue, WORKED_EXAMPLE.outputs.daysUntilDue);
assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
