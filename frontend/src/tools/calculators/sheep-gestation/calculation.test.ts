import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateSheepGestation } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('sheep gestation', () => {
  it('mating 2024-01-01 → lambing +147 and range 142–152', () => {
    const r = calculateSheepGestation({
      matingDate: '2024-01-01',
      lambingDate: '',
      lastEdited: 'matingDate',
    });
    assert.equal(r.lambingDateIso, '2024-05-27');
    assert.equal(r.rangeStartIso, '2024-05-22');
    assert.equal(r.rangeEndIso, '2024-06-01');
  });

  it('lambing reverses to mating', () => {
    const r = calculateSheepGestation({
      matingDate: '',
      lambingDate: '2024-05-27',
      lastEdited: 'lambingDate',
    });
    assert.equal(r.matingDateIso, '2024-01-01');
  });

  it('worked example lock', () => {
    const example = calculateSheepGestation({ ...WORKED_EXAMPLE.inputs });
    assert.equal(example.matingDateIso, WORKED_EXAMPLE.outputs.matingDateIso);
    assert.equal(example.lambingDateIso, WORKED_EXAMPLE.outputs.lambingDateIso);
    assert.equal(example.rangeStartIso, WORKED_EXAMPLE.outputs.rangeStartIso);
    assert.equal(example.rangeEndIso, WORKED_EXAMPLE.outputs.rangeEndIso);
    assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
