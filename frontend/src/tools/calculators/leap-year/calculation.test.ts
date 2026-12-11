import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildSingleResult,
  countLeapYears,
  getDaysInYear,
  getFebruaryDays,
  getLeapYearRange,
  getNextLeapYear,
  isLeapYear,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateLeapYear } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('leap-year', () => {
  it('Gregorian fixtures', () => {
    assert.equal(isLeapYear(2024), true);
    assert.equal(isLeapYear(2025), false);
    assert.equal(isLeapYear(2026), false);
    assert.equal(isLeapYear(2028), true);
    assert.equal(isLeapYear(1900), false);
    assert.equal(isLeapYear(2000), true);
    assert.equal(isLeapYear(2100), false);
    assert.equal(isLeapYear(2400), true);
    assert.equal(isLeapYear(1600), true);
    assert.equal(isLeapYear(1700), false);
  });

  it('days and February', () => {
    assert.equal(getDaysInYear(2024), 366);
    assert.equal(getDaysInYear(2025), 365);
    assert.equal(getFebruaryDays(2024), 29);
    assert.equal(getFebruaryDays(2025), 28);
  });

  it('next leap year', () => {
    assert.equal(getNextLeapYear(2025), 2028);
    assert.equal(getNextLeapYear(2024), 2028);
    assert.equal(getNextLeapYear(1899), 1904);
  });

  it('range 2000–2030', () => {
    const r = getLeapYearRange(2000, 2030);
    assert.equal(r.totalLeapYears, 8);
    assert.deepEqual(r.leapYears, [
      2000, 2004, 2008, 2012, 2016, 2020, 2024, 2028,
    ]);
    assert.equal(r.commonYears, 31 - 8);
    assert.equal(countLeapYears(2000, 2030), 8);
  });

  it('reversed range validation', () => {
    const input = createEmptyInput();
    input.startYear = '2030';
    input.endYear = '2000';
    const ev = evaluateLeapYear(input);
    assert.match(ev.errors.range ?? '', /greater/i);
    assert.equal(ev.result?.range ?? null, null);
  });

  it('empty year keeps null single', () => {
    const ev = evaluateLeapYear(createEmptyInput());
    assert.equal(ev.result, null);
  });

  it('single year evaluation', () => {
    const input = createEmptyInput();
    input.year = '2024';
    const ev = evaluateLeapYear(input);
    assert.ok(ev.result?.single);
    assert.equal(ev.result!.single!.isLeapYear, true);
    assert.equal(ev.result!.single!.nextLeapYear, 2028);
  });

  it('rejects decimals and negatives', () => {
    const a = createEmptyInput();
    a.year = '2024.5';
    assert.ok(evaluateLeapYear(a).errors.year);

    const b = createEmptyInput();
    b.year = '-4';
    assert.ok(evaluateLeapYear(b).errors.year);
  });

});

const worked = buildSingleResult(WORKED_EXAMPLE.inputs.year);
assert.equal(worked.year, WORKED_EXAMPLE.outputs.year);
assert.equal(worked.isLeapYear, WORKED_EXAMPLE.outputs.isLeapYear);
assert.equal(worked.statusLabel, WORKED_EXAMPLE.outputs.statusLabel);
assert.equal(worked.daysInYear, WORKED_EXAMPLE.outputs.daysInYear);
assert.equal(worked.februaryDays, WORKED_EXAMPLE.outputs.februaryDays);
assert.equal(worked.nextLeapYear, WORKED_EXAMPLE.outputs.nextLeapYear);
console.log('leap-year/calculation.test.ts: ok');
