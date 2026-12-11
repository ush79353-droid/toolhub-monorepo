import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  catYearsToHumanYears,
  humanYearsToCatYears,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('cat-age', () => {
  it('Omni chart integers: 1→15, 2→24, 5→36, 10→56', () => {
    assert.equal(catYearsToHumanYears(1), 15);
    assert.equal(catYearsToHumanYears(2), 24);
    assert.equal(catYearsToHumanYears(5), 36);
    assert.equal(catYearsToHumanYears(10), 56);
  });

  it('inverse of chart points', () => {
    assert.ok(Math.abs(humanYearsToCatYears(15) - 1) < 1e-9);
    assert.ok(Math.abs(humanYearsToCatYears(24) - 2) < 1e-9);
    assert.ok(Math.abs(humanYearsToCatYears(36) - 5) < 1e-9);
  });

  it('worked example matches engine', () => {
    assert.equal(
      catYearsToHumanYears(WORKED_EXAMPLE.inputs.catYears),
      WORKED_EXAMPLE.outputs.humanYears,
    );
  });
});
