import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDaysBetweenDates,
  exclusiveSignedDays,
  inclusiveSignedDays,
  isValidDate,
} from './calculation';
import { evaluateDaysBetweenDates } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('days-between-dates calculation', () => {
  it('Jul 4 → Jul 26 exclusive 22 / inclusive 23', () => {
    assert.equal(exclusiveSignedDays('2026-07-04', '2026-07-26'), 22);
    assert.equal(inclusiveSignedDays('2026-07-04', '2026-07-26'), 23);
    const ex = calculateDaysBetweenDates(
      '2026-07-04',
      '2026-07-26',
      false,
      'days'
    );
    assert.equal(ex.signedDays, 22);
    const inc = calculateDaysBetweenDates(
      '2026-07-04',
      '2026-07-26',
      true,
      'days'
    );
    assert.equal(inc.signedDays, 23);
  });

  it('same-day exclusive 0 / inclusive 1', () => {
    assert.equal(exclusiveSignedDays('2026-07-04', '2026-07-04'), 0);
    assert.equal(inclusiveSignedDays('2026-07-04', '2026-07-04'), 1);
  });

  it('reverse range keeps signed negative', () => {
    const r = calculateDaysBetweenDates(
      '2026-07-26',
      '2026-07-04',
      false,
      'days'
    );
    assert.equal(r.signedDays, -22);
    assert.equal(r.direction, 'backward');
    const inc = calculateDaysBetweenDates(
      '2026-07-26',
      '2026-07-04',
      true,
      'days'
    );
    assert.equal(inc.signedDays, -23);
  });

  it('Sep 1 2021 → Jun 5 2022 = 277 exclusive days, 0y 9m 4d', () => {
    const r = calculateDaysBetweenDates(
      '2021-09-01',
      '2022-06-05',
      false,
      'days'
    );
    assert.equal(r.signedDays, 277);
    assert.equal(r.calendarYears, 0);
    assert.equal(r.calendarMonths, 9);
    assert.equal(r.calendarDaysRemainder, 4);
    const inc = calculateDaysBetweenDates(
      '2021-09-01',
      '2022-06-05',
      true,
      'days'
    );
    assert.equal(inc.signedDays, 278);
  });

  it('weeks unit with remainder', () => {
    const r = calculateDaysBetweenDates(
      '2026-01-01',
      '2026-01-10',
      false,
      'weeks'
    );
    assert.equal(r.signedDays, 9);
    assert.equal(r.completedWeeks, 1);
    assert.equal(r.remainingDays, 2);
    assert.match(r.primaryLabel, /1 week/);
  });

  it('leap day included in exclusive span', () => {
    assert.equal(exclusiveSignedDays('2024-02-28', '2024-03-01'), 2);
    assert.equal(isValidDate('2024-02-29'), true);
  });

  it('months and years units use calendar exact-age', () => {
    const months = calculateDaysBetweenDates(
      '2024-01-15',
      '2025-04-15',
      false,
      'months'
    );
    assert.equal(months.totalMonths, 15);
    assert.equal(months.convertedValue, 15);

    const years = calculateDaysBetweenDates(
      '2020-03-01',
      '2026-03-01',
      false,
      'years'
    );
    assert.equal(years.convertedValue, 6);
  });

  it('validation empty / invalid / ok', () => {
    const empty = evaluateDaysBetweenDates({
      fromDate: '',
      toDate: '',
      includeEndDate: false,
      unit: 'days',
    });
    assert.ok(empty.errors.fromDate);
    assert.ok(empty.errors.toDate);

    const ok = evaluateDaysBetweenDates({
      fromDate: '2026-07-04',
      toDate: '2026-07-26',
      includeEndDate: true,
      unit: 'days',
    });
    assert.equal(ok.result?.signedDays, 23);
  });

  it('worked example matches engine', () => {
    const worked = calculateDaysBetweenDates(
      WORKED_EXAMPLE.inputs.fromIso,
      WORKED_EXAMPLE.inputs.toIso,
      WORKED_EXAMPLE.inputs.includeEndDate,
      WORKED_EXAMPLE.inputs.unit
    );
    assert.equal(worked.signedDays, WORKED_EXAMPLE.outputs.signedDays);
    assert.equal(worked.absoluteDays, WORKED_EXAMPLE.outputs.absoluteDays);
    assert.equal(
      worked.exclusiveSignedDays,
      WORKED_EXAMPLE.outputs.exclusiveSignedDays
    );
    assert.equal(worked.direction, WORKED_EXAMPLE.outputs.direction);
    assert.equal(worked.convertedValue, WORKED_EXAMPLE.outputs.convertedValue);
    assert.equal(worked.completedWeeks, WORKED_EXAMPLE.outputs.completedWeeks);
    assert.equal(worked.remainingDays, WORKED_EXAMPLE.outputs.remainingDays);
    assert.equal(worked.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
    assert.equal(worked.fromLabel, WORKED_EXAMPLE.outputs.fromLabel);
    assert.equal(worked.toLabel, WORKED_EXAMPLE.outputs.toLabel);
    assert.equal(worked.countingLabel, WORKED_EXAMPLE.outputs.countingLabel);
  });
});
