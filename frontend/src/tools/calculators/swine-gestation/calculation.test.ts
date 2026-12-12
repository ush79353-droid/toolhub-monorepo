import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateSwineGestation } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('swine gestation', () => {
  it('breeding 2024-01-01 → farrowing +114', () => {
    const r = calculateSwineGestation({
      breedingDate: '2024-01-01',
      farrowingDate: '',
      lastEdited: 'breedingDate',
    });
    assert.equal(r.farrowingDateIso, '2024-04-24');
    assert.equal(r.earliestDueIso, '2024-04-22');
    assert.equal(r.latestDueIso, '2024-04-30');
  });
});

const example = calculateSwineGestation(WORKED_EXAMPLE.inputs);
assert.equal(example.breedingDateIso, WORKED_EXAMPLE.outputs.breedingDateIso);
assert.equal(example.farrowingDateIso, WORKED_EXAMPLE.outputs.farrowingDateIso);
assert.equal(example.earliestDueIso, WORKED_EXAMPLE.outputs.earliestDueIso);
assert.equal(example.latestDueIso, WORKED_EXAMPLE.outputs.latestDueIso);
