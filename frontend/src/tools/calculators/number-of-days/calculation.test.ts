import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateNumberOfDays,
  getDaysBetween,
  getExclusiveDays,
  getInclusiveDays,
  isValidCalendarDate,
} from './calculation';
import {
  createBlankInput,
  createEmptyInput,
  DEFAULT_WORKING_DAYS,
} from './types';
import { evaluateNumberOfDays } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('number-of-days-calculator', () => {
  it('Apr 4 → Apr 7 2022 exclusive 3 / inclusive 4', () => {
    assert.equal(getExclusiveDays('2022-04-04', '2022-04-07'), 3);
    assert.equal(getInclusiveDays('2022-04-04', '2022-04-07'), 4);
    assert.equal(getDaysBetween('2022-04-04', '2022-04-07', false), 3);
    assert.equal(getDaysBetween('2022-04-04', '2022-04-07', true), 4);
  });

  it('Jan 1 → Jan 2 2022 exclusive 1 / inclusive 2', () => {
    assert.equal(getExclusiveDays('2022-01-01', '2022-01-02'), 1);
    assert.equal(getInclusiveDays('2022-01-01', '2022-01-02'), 2);
  });

  it('leap year Jan 1 2024 → Jan 1 2025 = 366 exclusive / 367 inclusive', () => {
    assert.equal(getExclusiveDays('2024-01-01', '2025-01-01'), 366);
    assert.equal(getInclusiveDays('2024-01-01', '2025-01-01'), 367);
  });

  it('Feb 28 → Mar 1 leap vs non-leap', () => {
    assert.equal(getExclusiveDays('2024-02-28', '2024-03-01'), 2);
    assert.equal(getInclusiveDays('2024-02-28', '2024-03-01'), 3);
    assert.equal(getExclusiveDays('2023-02-28', '2023-03-01'), 1);
    assert.equal(getInclusiveDays('2023-02-28', '2023-03-01'), 2);
  });

  it('same day exclusive 0 / inclusive 1', () => {
    assert.equal(getExclusiveDays('2022-01-01', '2022-01-01'), 0);
    assert.equal(getInclusiveDays('2022-01-01', '2022-01-01'), 1);
  });

  it('May 20 → Jul 5 2022 = 46 exclusive (guide example)', () => {
    assert.equal(getExclusiveDays('2022-05-20', '2022-07-05'), 46);
    assert.equal(getInclusiveDays('2022-05-20', '2022-07-05'), 47);
  });

  it('weekday and weekend calendar split', () => {
    // Mon Jan 4 2027 → Fri Jan 8 2027 inclusive = 5 weekdays, 0 weekend
    const r = calculateNumberOfDays(
      '2027-01-04',
      '2027-01-08',
      true,
      'days',
      DEFAULT_WORKING_DAYS,
      true,
      false,
      [],
      []
    );
    assert.equal(r.totalDays, 5);
    assert.equal(r.weekdayCalendarDays, 5);
    assert.equal(r.weekendCalendarDays, 0);
    assert.equal(r.businessDays, 5);
  });

  it('Fri → Mon spans weekend', () => {
    // Fri Jan 8 → Mon Jan 11 2027 exclusive
    const r = calculateNumberOfDays(
      '2027-01-08',
      '2027-01-11',
      false,
      'days',
      DEFAULT_WORKING_DAYS,
      true,
      false,
      [],
      []
    );
    assert.equal(r.totalDays, 3);
    assert.equal(r.weekendCalendarDays, 2); // Sat+Sun
    assert.equal(r.businessDays, 1); // Fri only in [Fri, Mon)
  });

  it('holiday excludes one business day', () => {
    const r = calculateNumberOfDays(
      '2027-01-04',
      '2027-01-08',
      true,
      'days',
      DEFAULT_WORKING_DAYS,
      true,
      true,
      ['2027-01-06'],
      []
    );
    assert.equal(r.businessDays, 4);
    assert.equal(r.holidayDays, 1);
  });

  it('custom exclusion dedupes with holiday', () => {
    const r = calculateNumberOfDays(
      '2027-01-04',
      '2027-01-08',
      true,
      'days',
      DEFAULT_WORKING_DAYS,
      true,
      true,
      ['2027-01-06'],
      ['2027-01-06', '2027-01-07']
    );
    assert.equal(r.holidayDays, 1);
    assert.equal(r.customExcludedDays, 1);
    assert.equal(r.businessDays, 3);
  });

  it('rejects invalid calendar dates', () => {
    assert.equal(isValidCalendarDate('2027-02-30'), false);
  });

  it('validation empty dates', () => {
    const blank = evaluateNumberOfDays(createBlankInput());
    assert.equal(blank.result, null);
    assert.ok(blank.errors.fromDate);
    assert.ok(blank.errors.toDate);
  });

  it('same-day empty input evaluates', () => {
    const ok = evaluateNumberOfDays(createEmptyInput('2022-04-04'));
    assert.ok(ok.result);
    assert.equal(ok.result!.totalDays, 0);
  });

  it('reversed dates use chronological order', () => {
    const r = calculateNumberOfDays(
      '2022-04-07',
      '2022-04-04',
      false,
      'days',
      DEFAULT_WORKING_DAYS,
      true,
      false,
      [],
      []
    );
    assert.equal(r.datesReversed, true);
    assert.equal(r.totalDays, 3);
  });
});

{
  const example = calculateNumberOfDays(
    WORKED_EXAMPLE.inputs.fromIso,
    WORKED_EXAMPLE.inputs.toIso,
    WORKED_EXAMPLE.inputs.includeEndDate,
    WORKED_EXAMPLE.inputs.unit,
    WORKED_EXAMPLE.inputs.workingDays,
    WORKED_EXAMPLE.inputs.excludeWeekends,
    WORKED_EXAMPLE.inputs.excludeHolidays,
    WORKED_EXAMPLE.inputs.holidays,
    WORKED_EXAMPLE.inputs.customExcludedDates,
  );
  assert.equal(example.totalDays, WORKED_EXAMPLE.outputs.totalDays);
  assert.equal(example.resultLabel, WORKED_EXAMPLE.outputs.resultLabel);
  assert.equal(
    example.weekdayCalendarDays,
    WORKED_EXAMPLE.outputs.weekdayCalendarDays,
  );
  assert.equal(
    example.weekendCalendarDays,
    WORKED_EXAMPLE.outputs.weekendCalendarDays,
  );
  assert.equal(example.businessDays, WORKED_EXAMPLE.outputs.businessDays);
  assert.equal(example.fromDateLabel, WORKED_EXAMPLE.outputs.fromDateLabel);
  assert.equal(example.toDateLabel, WORKED_EXAMPLE.outputs.toDateLabel);
}
