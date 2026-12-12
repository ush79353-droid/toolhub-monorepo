import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCompleteWeeks,
  calculateDaysBetween,
  calculateRemainingDays,
  calculateWeeksBetweenDates,
  getISOWeekNumber,
  validateDateRange,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateWeekCalculator } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('week-calculator', () => {
  it('same day → 0', () => {
    assert.equal(calculateDaysBetween('2026-01-01', '2026-01-01'), 0);
    const r = calculateWeeksBetweenDates({
      startingDate: '2026-01-01',
      endingDate: '2026-01-01',
    });
    assert.equal(r.completeWeeks, 0);
    assert.equal(r.remainingDays, 0);
  });

  it('1–6 days, 7 days, 8 days', () => {
    assert.equal(calculateDaysBetween('2026-01-01', '2026-01-02'), 1);
    assert.equal(calculateDaysBetween('2026-01-01', '2026-01-07'), 6);
    assert.equal(calculateDaysBetween('2026-01-01', '2026-01-08'), 7);
    assert.equal(calculateCompleteWeeks(7), 1);
    assert.equal(calculateRemainingDays(7), 0);
    assert.equal(calculateDaysBetween('2026-01-01', '2026-01-09'), 8);
    assert.equal(calculateCompleteWeeks(8), 1);
    assert.equal(calculateRemainingDays(8), 1);
  });

  it('fixture A: Jan 1→22 2026 = 21 days = 3 weeks', () => {
    const r = calculateWeeksBetweenDates({
      startingDate: '2026-01-01',
      endingDate: '2026-01-22',
    });
    assert.equal(r.totalDays, 21);
    assert.equal(r.completeWeeks, 3);
    assert.equal(r.remainingDays, 0);
  });

  it('fixture B: Jan 1→24 2026 = 23 days = 3w 2d', () => {
    const r = calculateWeeksBetweenDates({
      startingDate: '2026-01-01',
      endingDate: '2026-01-24',
    });
    assert.equal(r.totalDays, 23);
    assert.equal(r.completeWeeks, 3);
    assert.equal(r.remainingDays, 2);
  });

  it('14 days, 30 days, 100 days', () => {
    assert.equal(calculateDaysBetween('2026-01-01', '2026-01-15'), 14);
    assert.equal(calculateCompleteWeeks(14), 2);
    assert.equal(calculateDaysBetween('2026-01-01', '2026-01-31'), 30);
    assert.equal(calculateCompleteWeeks(30), 4);
    assert.equal(calculateRemainingDays(30), 2);
    assert.equal(calculateDaysBetween('2026-01-01', '2026-04-11'), 100);
  });

  it('year boundary and leap year', () => {
    assert.equal(calculateDaysBetween('2025-12-31', '2026-01-01'), 1);
    assert.equal(calculateDaysBetween('2024-02-28', '2024-03-01'), 2);
    assert.equal(calculateDaysBetween('2023-02-28', '2023-03-01'), 1);
  });

  it('multi-year range', () => {
    const r = calculateWeeksBetweenDates({
      startingDate: '2020-01-01',
      endingDate: '2026-01-01',
    });
    assert.equal(r.totalDays, 2192);
    assert.equal(r.completeWeeks, Math.floor(2192 / 7));
  });

  it('ISO week boundaries', () => {
    const a = getISOWeekNumber('2024-12-30');
    assert.equal(a.weekYear, 2025);
    assert.equal(a.weekNumber, 1);

    const b = getISOWeekNumber('2025-01-01');
    assert.equal(b.weekYear, 2025);
    assert.equal(b.weekNumber, 1);

    const c = getISOWeekNumber('2025-01-04');
    assert.equal(c.weekYear, 2025);
    assert.equal(c.weekNumber, 1);

    const d = getISOWeekNumber('2025-12-29');
    assert.equal(d.weekYear, 2026);
    assert.equal(d.weekNumber, 1);

    const e = getISOWeekNumber('2026-01-01');
    assert.equal(e.weekYear, 2026);
    assert.equal(e.weekNumber, 1);

    const f = getISOWeekNumber('2026-01-04');
    assert.equal(f.weekYear, 2026);
    assert.equal(f.weekNumber, 1);
  });

  it('ISO 53-week year sample (2020 has 53)', () => {
    const w = getISOWeekNumber('2020-12-31');
    assert.equal(w.weekYear, 2020);
    assert.equal(w.weekNumber, 53);
  });

  it('validateDateRange and evaluate', () => {
    assert.equal(
      validateDateRange({
        startingDate: '2026-01-01',
        endingDate: '2026-01-24',
      }),
      true
    );
    assert.equal(
      validateDateRange({
        startingDate: '2026-01-24',
        endingDate: '2026-01-01',
      }),
      false
    );

    const ok = evaluateWeekCalculator(createEmptyInput());
    assert.equal(ok.result?.totalDays, 23);

    const empty = evaluateWeekCalculator({
      startingDate: '',
      endingDate: '2026-01-01',
    });
    assert.ok(empty.errors.startingDate);
    assert.equal(empty.result, null);

    const reverse = evaluateWeekCalculator({
      startingDate: '2026-01-10',
      endingDate: '2026-01-01',
    });
    assert.equal(reverse.result, null);
    assert.ok(reverse.errors.form || reverse.errors.endingDate);
  });

  it('WORKED_EXAMPLE', () => {
    const r = calculateWeeksBetweenDates(WORKED_EXAMPLE.inputs);
    assert.equal(r.totalDays, WORKED_EXAMPLE.outputs.totalDays);
    assert.equal(r.completeWeeks, WORKED_EXAMPLE.outputs.completeWeeks);
    assert.equal(r.remainingDays, WORKED_EXAMPLE.outputs.remainingDays);
    assert.equal(r.formattedResult, WORKED_EXAMPLE.outputs.formattedResult);
    assert.equal(r.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
  });
});
