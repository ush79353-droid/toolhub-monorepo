import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateHorseGestation } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('horse-gestation', () => {
  it('mating + 338 → foaling; window 331–346', () => {
    const r = calculateHorseGestation({
      matingDate: '2026-01-01',
      foalingDate: '',
      lastEdited: 'matingDate',
      todayIso: '2026-01-01',
    });
    assert.equal(r.foalingDateIso, '2026-12-05');
    assert.equal(r.earliestIso, '2026-11-28');
    assert.equal(r.latestIso, '2026-12-13');
    assert.equal(r.pregnancyDay, 0);
    assert.equal(r.daysUntilFoaling, 338);
  });

  it('foaling − 338 → mating', () => {
    const r = calculateHorseGestation({
      matingDate: '',
      foalingDate: '2026-12-05',
      lastEdited: 'foalingDate',
      todayIso: '2026-12-05',
    });
    assert.equal(r.matingDateIso, '2026-01-01');
    assert.equal(r.daysUntilFoaling, 0);
  });
});

const example = calculateHorseGestation({ ...WORKED_EXAMPLE.inputs });
assert.equal(example.matingDateIso, WORKED_EXAMPLE.outputs.matingDateIso);
assert.equal(example.foalingDateIso, WORKED_EXAMPLE.outputs.foalingDateIso);
assert.equal(example.earliestIso, WORKED_EXAMPLE.outputs.earliestIso);
assert.equal(example.latestIso, WORKED_EXAMPLE.outputs.latestIso);
assert.equal(example.matingDateLabel, WORKED_EXAMPLE.outputs.matingDateLabel);
assert.equal(example.foalingDateLabel, WORKED_EXAMPLE.outputs.foalingDateLabel);
assert.equal(example.earliestLabel, WORKED_EXAMPLE.outputs.earliestLabel);
assert.equal(example.latestLabel, WORKED_EXAMPLE.outputs.latestLabel);
assert.equal(example.daysUntilFoaling, WORKED_EXAMPLE.outputs.daysUntilFoaling);
assert.equal(example.pregnancyDay, WORKED_EXAMPLE.outputs.pregnancyDay);
assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
