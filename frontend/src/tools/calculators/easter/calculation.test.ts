import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateEasterDate,
  calculatePaschalFullMoon,
  getEasterWeekday,
  getNextEasterDates,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateEaster } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('easter-calculator', () => {
  it('known Gregorian Easter Sundays', () => {
    const expected: Array<[number, number, number]> = [
      [2016, 3, 27],
      [2018, 4, 1],
      [2022, 4, 17],
      [2023, 4, 9],
      [2024, 3, 31],
      [2025, 4, 20],
      [2026, 4, 5],
      [2027, 3, 28],
      [2028, 4, 16],
      [2029, 4, 1],
      [2030, 4, 21],
    ];
    for (const [y, m, d] of expected) {
      const e = calculateEasterDate(y);
      assert.equal(e.month, m);
      assert.equal(e.day, d);
      assert.equal(getEasterWeekday(y), 'Sunday');
    }
  });

  it('2026 Paschal Full Moon is April 2', () => {
    const p = calculatePaschalFullMoon(2026);
    assert.equal(p.iso, '2026-04-02');
    assert.equal(calculateEasterDate(2026).iso, '2026-04-05');
  });

  it('Easter falls between March 22 and April 25', () => {
    for (let y = 1900; y <= 2100; y++) {
      const e = calculateEasterDate(y);
      const key = e.month * 100 + e.day;
      assert.ok(key >= 322 && key <= 425, `out of range ${y}: ${e.iso}`);
      assert.equal(getEasterWeekday(y), 'Sunday');
    }
  });

  it('century / leap year samples', () => {
    assert.equal(calculateEasterDate(2000).iso, '2000-04-23');
    assert.equal(calculateEasterDate(1900).iso, '1900-04-15');
    assert.equal(calculateEasterDate(2100).iso, '2100-03-28');
  });

  it('next ten years table', () => {
    const rows = getNextEasterDates(2026, 10);
    assert.equal(rows.length, 10);
    assert.equal(rows[0]!.year, 2026);
    assert.equal(rows[9]!.year, 2035);
    assert.equal(rows[0]!.easterSunday.iso, '2026-04-05');
    assert.equal(rows[0]!.paschalFullMoon.iso, '2026-04-02');
  });

  it('validation', () => {
    assert.ok(evaluateEaster({ year: '' }).errors.year);
    assert.ok(evaluateEaster({ year: '2026.5' }).errors.year);
    assert.ok(evaluateEaster({ year: '-1' }).errors.year);
    assert.ok(evaluateEaster({ year: '1500' }).errors.year);
    const ok = evaluateEaster(createEmptyInput(2026));
    assert.equal(ok.result?.easter.iso, '2026-04-05');
  });

  it('worked example matches engine', () => {
    const e = calculateEasterDate(WORKED_EXAMPLE.inputs.year);
    assert.equal(e.year, WORKED_EXAMPLE.outputs.year);
    assert.equal(e.month, WORKED_EXAMPLE.outputs.month);
    assert.equal(e.day, WORKED_EXAMPLE.outputs.day);
    assert.equal(e.iso, WORKED_EXAMPLE.outputs.iso);
  });
});
