import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateSheepGestation } from './calculation';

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
});
