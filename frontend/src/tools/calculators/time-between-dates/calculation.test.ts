import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateHoursBetweenDates,
  calculateMinutesBetweenDates,
  calculateSecondsBetweenDates,
  calculateTimeBetweenDates,
  calculateWorkingDays,
  getExclusiveDays,
  getInclusiveDays,
  validateDateRange,
} from './calculation';
import {
  createBlankInput,
  createEmptyInput,
  DEFAULT_WORKING_DAYS,
} from './types';
import { evaluateTimeBetweenDates } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('time-between-dates', () => {
  it('basic exclusive table', () => {
    assert.equal(getExclusiveDays('2026-01-01', '2026-01-05'), 4);
    assert.equal(getExclusiveDays('2026-01-01', '2026-01-01'), 0);
    assert.equal(getExclusiveDays('2026-01-01', '2026-01-02'), 1);
    assert.equal(getExclusiveDays('2026-02-12', '2026-02-19'), 7);
    assert.equal(getExclusiveDays('2026-12-30', '2027-01-02'), 3);
  });

  it('include end date', () => {
    assert.equal(getInclusiveDays('2026-01-01', '2026-01-05'), 5);
    assert.equal(getInclusiveDays('2026-01-01', '2026-01-01'), 1);

    const excl = calculateTimeBetweenDates(
      '2026-01-01',
      '2026-01-05',
      false,
      'days',
      'days',
      DEFAULT_WORKING_DAYS,
      true,
      false,
      [],
      []
    );
    assert.equal(excl.totalDays, 4);
    assert.equal(excl.primaryLabel, '4 days');

    const incl = calculateTimeBetweenDates(
      '2026-01-01',
      '2026-01-05',
      true,
      'days',
      'days',
      DEFAULT_WORKING_DAYS,
      true,
      false,
      [],
      []
    );
    assert.equal(incl.totalDays, 5);
  });

  it('leap years', () => {
    assert.equal(getExclusiveDays('2024-02-28', '2024-03-01'), 2);
    assert.equal(getExclusiveDays('2025-02-28', '2025-03-01'), 1);
    assert.equal(getExclusiveDays('2024-02-29', '2024-03-01'), 1);
  });

  it('working days Mon–Fri / weekend / Fri–Mon', () => {
    // Mon Jan 5 → Fri Jan 9 2026
    assert.equal(
      calculateWorkingDays(
        '2026-01-05',
        '2026-01-09',
        true,
        DEFAULT_WORKING_DAYS,
        true,
        false,
        [],
        []
      ),
      5
    );
    assert.equal(
      calculateWorkingDays(
        '2026-01-05',
        '2026-01-09',
        false,
        DEFAULT_WORKING_DAYS,
        true,
        false,
        [],
        []
      ),
      4
    );

    // Sat–Sun Jan 10–11 2026
    assert.equal(
      calculateWorkingDays(
        '2026-01-10',
        '2026-01-11',
        true,
        DEFAULT_WORKING_DAYS,
        true,
        false,
        [],
        []
      ),
      0
    );

    // Fri Jan 9 → Mon Jan 12 2026
    assert.equal(
      calculateWorkingDays(
        '2026-01-09',
        '2026-01-12',
        true,
        DEFAULT_WORKING_DAYS,
        true,
        false,
        [],
        []
      ),
      2
    );
    assert.equal(
      calculateWorkingDays(
        '2026-01-09',
        '2026-01-12',
        false,
        DEFAULT_WORKING_DAYS,
        true,
        false,
        [],
        []
      ),
      1
    );
  });

  it('unit conversions from calendar days', () => {
    assert.equal(calculateHoursBetweenDates(1), 24);
    assert.equal(calculateMinutesBetweenDates(1), 1440);
    assert.equal(calculateSecondsBetweenDates(1), 86400);

    const week = calculateTimeBetweenDates(
      '2026-01-01',
      '2026-01-08',
      false,
      'weeks',
      'days',
      DEFAULT_WORKING_DAYS,
      true,
      false,
      [],
      []
    );
    assert.equal(week.completedWeeks, 1);
    assert.equal(week.remainingDays, 0);

    const twoWeeks = calculateTimeBetweenDates(
      '2026-01-01',
      '2026-01-15',
      false,
      'weeks',
      'days',
      DEFAULT_WORKING_DAYS,
      true,
      false,
      [],
      []
    );
    assert.equal(twoWeeks.completedWeeks, 2);

    const hours = calculateTimeBetweenDates(
      '2026-01-01',
      '2026-01-02',
      false,
      'hours',
      'days',
      DEFAULT_WORKING_DAYS,
      true,
      false,
      [],
      []
    );
    assert.equal(hours.resultValue, 24);
    assert.equal(hours.primaryLabel, '24 hours');
  });

  it('rejects reverse dates; empty evaluate', () => {
    assert.equal(validateDateRange('2026-01-05', '2026-01-01').ok, false);
    assert.throws(() =>
      calculateTimeBetweenDates(
        '2026-01-05',
        '2026-01-01',
        false,
        'days',
        'days',
        DEFAULT_WORKING_DAYS,
        true,
        false,
        [],
        []
      )
    );

    const bad = evaluateTimeBetweenDates({
      ...createEmptyInput('2026-01-05'),
      toDate: '2026-01-01',
    });
    assert.equal(bad.result, null);
    assert.match(bad.errors.toDate ?? '', /on or after/);

    assert.equal(evaluateTimeBetweenDates(createBlankInput()).result, null);

    const same = evaluateTimeBetweenDates(createEmptyInput('2026-06-15'));
    assert.equal(same.result?.totalDays, 0);
    assert.equal(same.result?.primaryLabel, '0 days');
  });
});

{
  const r = calculateTimeBetweenDates(
    WORKED_EXAMPLE.inputs.fromIso,
    WORKED_EXAMPLE.inputs.toIso,
    WORKED_EXAMPLE.inputs.includeEndDate,
    WORKED_EXAMPLE.inputs.unit,
    WORKED_EXAMPLE.inputs.workingUnit,
    WORKED_EXAMPLE.inputs.workingDays,
    WORKED_EXAMPLE.inputs.excludeWeekends,
    WORKED_EXAMPLE.inputs.excludeHolidays,
    WORKED_EXAMPLE.inputs.holidays,
    WORKED_EXAMPLE.inputs.customExcludedDates,
  );
  assert.equal(r.totalDays, WORKED_EXAMPLE.outputs.totalDays);
  assert.equal(r.exclusiveDays, WORKED_EXAMPLE.outputs.exclusiveDays);
  assert.equal(r.inclusiveDays, WORKED_EXAMPLE.outputs.inclusiveDays);
  assert.equal(r.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
  assert.equal(r.totalHours, WORKED_EXAMPLE.outputs.totalHours);
  assert.equal(r.totalMinutes, WORKED_EXAMPLE.outputs.totalMinutes);
  assert.equal(r.totalSeconds, WORKED_EXAMPLE.outputs.totalSeconds);
  assert.equal(r.workingDaysCount, WORKED_EXAMPLE.outputs.workingDaysCount);
  assert.equal(
    r.workingResultLabel,
    WORKED_EXAMPLE.outputs.workingResultLabel,
  );
}

console.log('time-between-dates calculation.test.ts: ok');
