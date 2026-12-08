import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateHorseGestation } from './calculation';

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
