import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  addDaysIso,
  calculateBusinessDays,
  calculateCalendarDays,
  getDateRange,
  isBusinessDay,
  isSaturday,
  isSunday,
} from './calculation';
import { createBlankInput, createEmptyInput, MAX_HOLIDAYS } from './types';
import { evaluateBusinessDays } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('business-days', () => {
  it('same-day include/exclude end', () => {
    assert.equal(calculateCalendarDays('2026-12-03', '2026-12-03', true), 1);
    assert.equal(calculateCalendarDays('2026-12-03', '2026-12-03', false), 0);
    assert.equal(
      calculateBusinessDays('2026-12-03', '2026-12-03', true, 'all-days', [])
        .businessDays,
      1
    );
    assert.equal(
      calculateBusinessDays('2026-12-03', '2026-12-03', false, 'all-days', [])
        .businessDays,
      0
    );
  });

  it('seven-day all / weekends / sundays-only', () => {
    // Mon Dec 1 – Sun Dec 7 2025 inclusive
    const all = calculateBusinessDays(
      '2025-12-01',
      '2025-12-07',
      true,
      'all-days',
      []
    );
    assert.equal(all.totalCalendarDays, 7);
    assert.equal(all.businessDays, 7);
    assert.equal(all.saturdayCount, 1);
    assert.equal(all.sundayCount, 1);

    const weekdays = calculateBusinessDays(
      '2025-12-01',
      '2025-12-07',
      true,
      'exclude-weekends',
      []
    );
    assert.equal(weekdays.businessDays, 5);

    const noSun = calculateBusinessDays(
      '2025-12-01',
      '2025-12-07',
      true,
      'exclude-sundays',
      []
    );
    assert.equal(noSun.businessDays, 6);
    assert.equal(isBusinessDay('2025-12-06', 'exclude-sundays'), true); // Sat
    assert.equal(isBusinessDay('2025-12-07', 'exclude-sundays'), false); // Sun
    assert.equal(isSaturday('2025-12-06'), true);
    assert.equal(isSunday('2025-12-07'), true);
  });

  it('exclude end date shortens range by one', () => {
    const incl = calculateBusinessDays(
      '2025-12-01',
      '2025-12-05',
      true,
      'all-days',
      []
    );
    const excl = calculateBusinessDays(
      '2025-12-01',
      '2025-12-05',
      false,
      'all-days',
      []
    );
    assert.equal(incl.totalCalendarDays, 5);
    assert.equal(excl.totalCalendarDays, 4);
  });

  it('month / year / leap boundaries', () => {
    assert.equal(
      calculateCalendarDays('2026-01-30', '2026-02-02', true),
      4
    );
    assert.equal(
      calculateCalendarDays('2025-12-30', '2026-01-02', true),
      4
    );
    assert.equal(
      getDateRange('2024-02-28', '2024-03-01', true).includes('2024-02-29'),
      true
    );
    assert.equal(
      getDateRange('2025-02-28', '2025-03-01', true).includes('2025-02-29'),
      false
    );
    assert.equal(addDaysIso('2024-02-28', 1), '2024-02-29');
  });

  it('weekday holiday subtracts once; weekend holiday does not double-count', () => {
    const base = calculateBusinessDays(
      '2025-12-01',
      '2025-12-07',
      true,
      'exclude-weekends',
      []
    );
    assert.equal(base.businessDays, 5);

    const withWed = calculateBusinessDays(
      '2025-12-01',
      '2025-12-07',
      true,
      'exclude-weekends',
      ['2025-12-03', '2025-12-03']
    );
    assert.equal(withWed.businessDays, 4);
    assert.equal(withWed.holidayCount, 1);

    const satHoliday = calculateBusinessDays(
      '2025-12-01',
      '2025-12-07',
      true,
      'exclude-weekends',
      ['2025-12-06']
    );
    assert.equal(satHoliday.businessDays, 5);
    assert.equal(satHoliday.holidayCount, 0);

    const outOfRange = calculateBusinessDays(
      '2025-12-01',
      '2025-12-07',
      true,
      'exclude-weekends',
      ['2025-11-01']
    );
    assert.equal(outOfRange.holidayCount, 0);
  });

  it('holiday in all-days mode on Sunday counts', () => {
    const r = calculateBusinessDays(
      '2025-12-01',
      '2025-12-07',
      true,
      'all-days',
      ['2025-12-07']
    );
    assert.equal(r.businessDays, 6);
    assert.equal(r.holidayCount, 1);
  });

  it('validation rejects empty, inverted range, bad holiday; allows blank holidays', () => {
    const blank = evaluateBusinessDays(createBlankInput());
    assert.equal(blank.result, null);
    assert.ok(blank.errors.startDate);

    const inverted = evaluateBusinessDays({
      ...createEmptyInput('2026-12-10'),
      startDate: '2026-12-10',
      endDate: '2026-12-01',
    });
    assert.equal(inverted.result, null);

    const badHoliday = evaluateBusinessDays({
      ...createEmptyInput('2026-12-01'),
      startDate: '2026-12-01',
      endDate: '2026-12-10',
      holidays: ['not-a-date'],
    });
    assert.equal(badHoliday.result, null);

    const ok = evaluateBusinessDays({
      ...createEmptyInput('2025-12-01'),
      startDate: '2025-12-01',
      endDate: '2025-12-07',
      includeEndDate: true,
      mode: 'exclude-weekends',
      holidays: ['', '2025-12-03'],
    });
    assert.ok(ok.result);
    assert.equal(ok.result!.businessDays, 4);
  });

  it('max holidays constant is 50', () => {
    assert.equal(MAX_HOLIDAYS, 50);
    const tooMany = evaluateBusinessDays({
      ...createEmptyInput('2026-01-01'),
      startDate: '2026-01-01',
      endDate: '2026-12-31',
      holidays: Array.from({ length: 51 }, () => '2026-01-02'),
    });
    assert.equal(tooMany.result, null);
    assert.ok(tooMany.errors.holidays);
  });

  it('worked example matches engine', () => {
    const result = calculateBusinessDays(
      WORKED_EXAMPLE.inputs.startIso,
      WORKED_EXAMPLE.inputs.endIso,
      WORKED_EXAMPLE.inputs.includeEndDate,
      WORKED_EXAMPLE.inputs.mode,
      [...WORKED_EXAMPLE.inputs.holidays]
    );
    assert.equal(result.totalCalendarDays, WORKED_EXAMPLE.outputs.totalCalendarDays);
    assert.equal(result.businessDays, WORKED_EXAMPLE.outputs.businessDays);
    assert.equal(result.saturdayCount, WORKED_EXAMPLE.outputs.saturdayCount);
    assert.equal(result.sundayCount, WORKED_EXAMPLE.outputs.sundayCount);
    assert.equal(result.weekendDays, WORKED_EXAMPLE.outputs.weekendDays);
    assert.equal(result.holidayCount, WORKED_EXAMPLE.outputs.holidayCount);
    assert.equal(result.excludedDays, WORKED_EXAMPLE.outputs.excludedDays);
    assert.equal(result.startDateLabel, WORKED_EXAMPLE.outputs.startDateLabel);
    assert.equal(result.endDateLabel, WORKED_EXAMPLE.outputs.endDateLabel);
    assert.equal(result.modeLabel, WORKED_EXAMPLE.outputs.modeLabel);
    assert.equal(result.rangeLabel, WORKED_EXAMPLE.outputs.rangeLabel);
  });
});
