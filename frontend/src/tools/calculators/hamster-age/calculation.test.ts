import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { hamsterMonthsToHumanYears } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('hamster-age', () => {
  it('Omni get_age piecewise (human years)', () => {
    assert.equal(hamsterMonthsToHumanYears(1), 14);
    assert.equal(hamsterMonthsToHumanYears(2), 20);
    assert.equal(hamsterMonthsToHumanYears(6), 34);
    assert.equal(hamsterMonthsToHumanYears(12), 58);
    assert.equal(hamsterMonthsToHumanYears(24), 70);
    assert.equal(hamsterMonthsToHumanYears(36), 100);
  });

  it('rejects above 36 months', () => {
    assert.throws(() => hamsterMonthsToHumanYears(37));
  });

  it('worked example matches engine', () => {
    assert.equal(
      hamsterMonthsToHumanYears(WORKED_EXAMPLE.inputs.hamsterAgeMonths),
      WORKED_EXAMPLE.outputs.humanAgeYears,
    );
  });
});
