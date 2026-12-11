import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  addDays,
  addMonths,
  addYears,
  calculateDateAddSubtract,
  calculateDateDaysMode,
  calculateDateDifferenceMode,
  subtractDays,
  subtractMonths,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateDateCalculator } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('date-calculator', () => {
  it('add/subtract days and months with clamp', () => {
    assert.equal(addDays('2027-01-01', 30), '2027-01-31');
    assert.equal(subtractDays('2027-01-15', 10), '2027-01-05');
    assert.equal(addMonths('2027-01-31', 1), '2027-02-28');
    assert.equal(addMonths('2028-01-31', 1), '2028-02-29');
    assert.equal(subtractMonths('2027-03-31', 1), '2027-02-28');
    assert.equal(addYears('2024-02-29', 1), '2025-02-28');
  });

  it('combined add-subtract mode', () => {
    const r = calculateDateAddSubtract('2026-01-10', 'add', 1, 2, 3, 5);
    assert.equal(r.resultingDateIso, '2027-04-05');
    const back = calculateDateAddSubtract('2027-04-05', 'subtract', 1, 2, 3, 5);
    assert.equal(back.resultingDateIso, '2026-01-10');
  });

  it('days-only mode', () => {
    const r = calculateDateDaysMode('2027-01-01', 'add', 30);
    assert.equal(r.resultingDateIso, '2027-01-31');
  });

  it('difference mode inclusive/exclusive and reverse order', () => {
    const excl = calculateDateDifferenceMode(
      '2026-01-01',
      '2026-01-11',
      false
    );
    assert.equal(excl.totalDays, 10);
    const incl = calculateDateDifferenceMode(
      '2026-01-01',
      '2026-01-11',
      true
    );
    assert.equal(incl.totalDays, 11);

    const same = calculateDateDifferenceMode(
      '2026-06-15',
      '2026-06-15',
      true
    );
    assert.equal(same.totalDays, 1);
    assert.equal(same.years, 0);

    const rev = calculateDateDifferenceMode(
      '2026-01-11',
      '2026-01-01',
      false
    );
    assert.equal(rev.totalDays, 10);
    assert.equal(rev.years, 0);

    const year = calculateDateDifferenceMode(
      '2000-03-15',
      '2025-11-29',
      false
    );
    assert.equal(year.years, 25);
    assert.equal(year.months, 8);
    assert.equal(year.days, 14);
  });

  it('validation rejects empty and bad numbers', () => {
    const blank = evaluateDateCalculator(createBlankInput());
    assert.equal(blank.result, null);

    const ok = evaluateDateCalculator({
      ...createEmptyInput('2027-01-01'),
      startDate: '2027-01-01',
      daysOnly: '30',
      mode: 'days',
      operation: 'add',
    });
    assert.ok(ok.result);
    assert.equal(ok.result!.resultingDateIso, '2027-01-31');
  });

  it('worked example', () => {
    assert.equal(
      addDays(WORKED_EXAMPLE.inputs.startDate, WORKED_EXAMPLE.inputs.days),
      WORKED_EXAMPLE.outputs.resultingDateIso,
    );
  });
});
