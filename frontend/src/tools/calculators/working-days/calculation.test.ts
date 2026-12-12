import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateWorkingDays,
  calculateWorkingDaysBetween,
} from './calculation';
import { createBlankInput, createEmptyInput, MAX_HOLIDAYS } from './types';
import { evaluateWorkingDays } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('working-days', () => {
  it('Aug 2022 exclude weekends inclusive = 23', () => {
    const r = calculateWorkingDays(
      '2022-08-01',
      '2022-08-31',
      true,
      'exclude-weekends',
      []
    );
    assert.equal(r.totalCalendarDays, 31);
    assert.equal(r.weekendDays, 8);
    assert.equal(r.businessDays, 23);
  });

  it('Aug 1–7 2022: all / weekends / Sundays-only', () => {
    assert.equal(
      calculateWorkingDaysBetween(
        '2022-08-01',
        '2022-08-07',
        true,
        'all-days',
        []
      ).businessDays,
      7
    );
    assert.equal(
      calculateWorkingDays(
        '2022-08-01',
        '2022-08-07',
        true,
        'exclude-weekends',
        []
      ).businessDays,
      5
    );
    assert.equal(
      calculateWorkingDays(
        '2022-08-01',
        '2022-08-07',
        true,
        'exclude-sundays',
        []
      ).businessDays,
      6
    );
  });

  it('exclude end date Mon–Fri Aug 1–5 → 4', () => {
    assert.equal(
      calculateWorkingDays(
        '2022-08-01',
        '2022-08-05',
        false,
        'exclude-weekends',
        []
      ).businessDays,
      4
    );
  });

  it('holiday Wed Aug 3 subtracts once; Sat holiday does not double-count', () => {
    assert.equal(
      calculateWorkingDays(
        '2022-08-01',
        '2022-08-05',
        true,
        'exclude-weekends',
        ['2022-08-03']
      ).businessDays,
      4
    );
    const sat = calculateWorkingDays(
      '2022-08-01',
      '2022-08-07',
      true,
      'exclude-weekends',
      ['2022-08-06']
    );
    assert.equal(sat.businessDays, 5);
    assert.equal(sat.holidayCount, 0);
  });

  it('December 2022 Mon–Fri = 22 working days', () => {
    const r = calculateWorkingDays(
      '2022-12-01',
      '2022-12-31',
      true,
      'exclude-weekends',
      []
    );
    assert.equal(r.totalCalendarDays, 31);
    assert.equal(r.weekendDays, 9);
    assert.equal(r.businessDays, 22);
  });

  it('evaluate defaults and validation', () => {
    assert.equal(evaluateWorkingDays(createBlankInput()).result, null);
    const empty = evaluateWorkingDays(createEmptyInput('2022-08-01'));
    assert.ok(empty.errors.endDate);
    assert.equal(empty.result, null);

    const ok = evaluateWorkingDays({
      ...createEmptyInput('2022-08-01'),
      endDate: '2022-08-31',
      includeEndDate: true,
      mode: 'exclude-weekends',
      holidays: ['', '', '', '', ''],
    });
    assert.equal(ok.result?.businessDays, 23);
    assert.equal(MAX_HOLIDAYS, 50);
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const result = calculateWorkingDays(
      WORKED_EXAMPLE.inputs.startIso,
      WORKED_EXAMPLE.inputs.endIso,
      WORKED_EXAMPLE.inputs.includeEndDate,
      WORKED_EXAMPLE.inputs.mode,
      [...WORKED_EXAMPLE.inputs.holidays]
    );
    assert.equal(
      result.totalCalendarDays,
      WORKED_EXAMPLE.outputs.totalCalendarDays
    );
    assert.equal(result.businessDays, WORKED_EXAMPLE.outputs.businessDays);
    assert.equal(result.saturdayCount, WORKED_EXAMPLE.outputs.saturdayCount);
    assert.equal(result.sundayCount, WORKED_EXAMPLE.outputs.sundayCount);
    assert.equal(result.weekendDays, WORKED_EXAMPLE.outputs.weekendDays);
    assert.equal(result.holidayCount, WORKED_EXAMPLE.outputs.holidayCount);
    assert.equal(result.excludedDays, WORKED_EXAMPLE.outputs.excludedDays);
    assert.equal(
      result.startDateLabel,
      WORKED_EXAMPLE.outputs.startDateLabel
    );
    assert.equal(result.endDateLabel, WORKED_EXAMPLE.outputs.endDateLabel);
    assert.equal(result.modeLabel, WORKED_EXAMPLE.outputs.modeLabel);
    assert.equal(result.rangeLabel, WORKED_EXAMPLE.outputs.rangeLabel);
  });
});
